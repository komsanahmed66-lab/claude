"""HB wax-seal animation: procedural Blender (Cycles) scene.

Usage: python seal.py --out DIR [--start F] [--end F] [--step N] [--pct 100]
                      [--samples 64] [--frames 10,50,...]
Units: 1 BU = 1 cm. Paper (envelope body top) at z = 0, seal centred at origin,
camera in front (-Y) looking down at ~44 deg.
"""
import bpy, math, sys, os, argparse
import numpy as np
from mathutils import Vector, Matrix, Euler
from scipy import ndimage as ndi
from scipy.interpolate import PchipInterpolator
from bpy_extras.object_utils import world_to_camera_view

HERE = os.path.dirname(os.path.abspath(__file__))
FPS, NFR = 30, 270                     # 9.0 s

# ------------------------------------------------------------------ colours
def lin(c):
    c = np.asarray(c, float) / 255.0
    return tuple(np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)) + (1.0,)

GREEN_WAX = lin((20, 70, 52))
GREEN_LACQ = lin((17, 60, 45))
GREEN_TABLE = lin((4, 19, 14))
GREEN_EDGE = lin((28, 84, 62))
IVORY_A = lin((240, 232, 216))
IVORY_B = lin((229, 219, 202))
SILVER = (0.86, 0.85, 0.82, 1.0)

# ------------------------------------------------------------------ layout
Z_FLAP = 0.042         # flap thickness
ENV_T = 0.16           # envelope thickness
TIP_Y = -1.56          # V tip of flap (world y)
TIP_RAD = 0.22
R_FACE, R_STAMP = 1.20, 1.25
ZF_FINAL = 0.17
DOME = [(0.55, 0.30), (0.70, 0.36), (0.80, 0.40)]   # (base radius, height) after each drop
K_MB = 0.5749          # metaball iso radius / element radius (stiffness 2, threshold .6)

CAM_EL, CAM_D, CAM_LENS = math.radians(44.0), 18.8, 90.0
CAM_TARGET = Vector((0.0, 0.25, 0.0))
SUN_AZ = Vector((0.50, 0.87, 0.0)).normalized()     # sun comes FROM this horizontal dir
SUN_EL = math.radians(38.0)


def ss(e0, e1, x):
    t = np.clip((np.asarray(x, float) - e0) / (e1 - e0), 0.0, 1.0)
    return t * t * (3 - 2 * t)


def ease_out(x):
    x = min(max(x, 0.0), 1.0); return 1 - (1 - x) ** 3


def ease_in(x):
    x = min(max(x, 0.0), 1.0); return x ** 3


def ease_io(x):
    x = min(max(x, 0.0), 1.0); return x * x * (3 - 2 * x)


def dome_params(a, H):
    A = a / 0.989
    C = H / 0.85
    zc = Z_FLAP - 0.15 * C
    return A, C, zc


# ================================================================== materials
def nodes_mat(name):
    m = bpy.data.materials.new(name)
    try:
        m.use_nodes = True
    except Exception:
        pass
    nt = m.node_tree
    for n in list(nt.nodes):
        if n.type != 'OUTPUT_MATERIAL':
            nt.nodes.remove(n)
    out = [n for n in nt.nodes if n.type == 'OUTPUT_MATERIAL'][0]
    p = nt.nodes.new('ShaderNodeBsdfPrincipled')
    nt.links.new(p.outputs['BSDF'], out.inputs['Surface'])
    return m, nt, p


def add_bump(nt, p, scale, strength, distance, detail=8.0, rough=0.6, voronoi=None, coords='Object'):
    tc = nt.nodes.new('ShaderNodeTexCoord')
    nz = nt.nodes.new('ShaderNodeTexNoise')
    nz.inputs['Scale'].default_value = scale
    nz.inputs['Detail'].default_value = detail
    nz.inputs['Roughness'].default_value = rough
    nt.links.new(tc.outputs[coords], nz.inputs['Vector'])
    h = nz.outputs['Fac']
    if voronoi:
        vo = nt.nodes.new('ShaderNodeTexVoronoi')
        vo.inputs['Scale'].default_value = voronoi
        nt.links.new(tc.outputs[coords], vo.inputs['Vector'])
        mx = nt.nodes.new('ShaderNodeMath'); mx.operation = 'MULTIPLY_ADD'
        nt.links.new(vo.outputs['Distance'], mx.inputs[0])
        mx.inputs[1].default_value = 0.5
        nt.links.new(h, mx.inputs[2])
        h = mx.outputs[0]
    b = nt.nodes.new('ShaderNodeBump')
    b.inputs['Strength'].default_value = strength
    b.inputs['Distance'].default_value = distance
    nt.links.new(h, b.inputs['Height'])
    nt.links.new(b.outputs['Normal'], p.inputs['Normal'])
    return tc


def make_materials():
    M = {}
    # paper ------------------------------------------------------------
    m, nt, p = nodes_mat('paper')
    tc = add_bump(nt, p, scale=16.0, strength=0.9, distance=0.010, detail=12, rough=0.72, voronoi=70.0)
    mot = nt.nodes.new('ShaderNodeTexNoise'); mot.inputs['Scale'].default_value = 2.2
    mot.inputs['Detail'].default_value = 6
    nt.links.new(tc.outputs['Object'], mot.inputs['Vector'])
    mix = nt.nodes.new('ShaderNodeMix'); mix.data_type = 'RGBA'
    nt.links.new(mot.outputs['Fac'], mix.inputs['Factor'])
    mix.inputs['A'].default_value = IVORY_A
    mix.inputs['B'].default_value = IVORY_B
    nt.links.new(mix.outputs['Result'], p.inputs['Base Color'])
    p.inputs['Roughness'].default_value = 0.92
    p.inputs['Specular IOR Level'].default_value = 0.15
    M['paper'] = m
    # painted flap edge ------------------------------------------------
    m, nt, p = nodes_mat('edge')
    p.inputs['Base Color'].default_value = GREEN_EDGE
    p.inputs['Roughness'].default_value = 0.55
    M['edge'] = m
    # table (dark green cloth) -------------------------------------------
    m, nt, p = nodes_mat('table')
    add_bump(nt, p, scale=28.0, strength=0.35, distance=0.01, detail=6, rough=0.7)
    p.inputs['Base Color'].default_value = GREEN_TABLE
    p.inputs['Roughness'].default_value = 0.8
    p.inputs['Specular IOR Level'].default_value = 0.08
    p.inputs['Sheen Weight'].default_value = 0.12
    p.inputs['Sheen Tint'].default_value = lin((40, 90, 70))
    M['table'] = m
    # wax -----------------------------------------------------------------
    m, nt, p = nodes_mat('wax')
    add_bump(nt, p, scale=55.0, strength=0.06, distance=0.004, detail=4, rough=0.55)
    p.inputs['Base Color'].default_value = GREEN_WAX
    p.inputs['Roughness'].default_value = 0.14
    p.inputs['IOR'].default_value = 1.5
    M['wax'] = m
    M['wax_bsdf'] = p
    # handle lacquer --------------------------------------------------
    m, nt, p = nodes_mat('lacquer')
    p.inputs['Base Color'].default_value = GREEN_LACQ
    p.inputs['Roughness'].default_value = 0.34
    p.inputs['Coat Weight'].default_value = 0.25
    p.inputs['Coat Roughness'].default_value = 0.12
    p.inputs['Specular IOR Level'].default_value = 0.35
    M['lacquer'] = m
    m, nt, p = nodes_mat('grip')
    add_bump(nt, p, scale=34.0, strength=0.55, distance=0.02, detail=3, rough=0.5)
    p.inputs['Base Color'].default_value = GREEN_LACQ
    p.inputs['Roughness'].default_value = 0.42
    p.inputs['Coat Weight'].default_value = 0.3
    M['grip'] = m
    # metal -----------------------------------------------------------
    m, nt, p = nodes_mat('metal')
    p.inputs['Base Color'].default_value = SILVER
    p.inputs['Metallic'].default_value = 1.0
    p.inputs['Roughness'].default_value = 0.21
    M['metal'] = m
    return M


# ================================================================== geometry helpers
def mesh_obj(name, verts, faces, mat=None, smooth=True, sharp_deg=None):
    me = bpy.data.meshes.new(name)
    me.from_pydata([tuple(v) for v in verts], [], [tuple(f) for f in faces])
    me.update()
    if smooth:
        me.shade_smooth()
        if sharp_deg is not None:
            me.set_sharp_from_angle(angle=math.radians(sharp_deg))
    ob = bpy.data.objects.new(name, me)
    bpy.context.scene.collection.objects.link(ob)
    if mat is not None:
        ob.data.materials.append(mat)
    return ob


def lathe(name, prof, seg=128, mats=None, mat_fn=None, sharp_deg=40):
    """prof: list of (r, z) from bottom to top; r==0 entries become poles."""
    verts, faces, rings = [], [], []
    ang = np.linspace(0, 2 * math.pi, seg, endpoint=False)
    for r, z in prof:
        if r <= 1e-6:
            rings.append([len(verts)]); verts.append((0, 0, z))
        else:
            idx = list(range(len(verts), len(verts) + seg))
            verts += [(r * math.cos(a), r * math.sin(a), z) for a in ang]
            rings.append(idx)
    fmat = []
    for i in range(len(rings) - 1):
        A, B = rings[i], rings[i + 1]
        zmid = 0.5 * (prof[i][1] + prof[i + 1][1])
        if len(A) == 1 and len(B) == 1:
            continue
        if len(A) == 1:
            for j in range(seg):
                faces.append((A[0], B[(j + 1) % seg], B[j]))
                fmat.append(zmid)
        elif len(B) == 1:
            for j in range(seg):
                faces.append((A[j], A[(j + 1) % seg], B[0]))
                fmat.append(zmid)
        else:
            for j in range(seg):
                faces.append((A[j], A[(j + 1) % seg], B[(j + 1) % seg], B[j]))
                fmat.append(zmid)
    ob = mesh_obj(name, verts, faces, smooth=True, sharp_deg=sharp_deg)
    if mats:
        for m in mats:
            ob.data.materials.append(m)
        if mat_fn:
            idx = [mat_fn(z) for z in fmat]
            ob.data.polygons.foreach_set('material_index', idx)
    return ob


def flap_outline(y_top, n_arc=24):
    rho = TIP_RAD
    cy = TIP_Y + rho * math.sqrt(2)
    pts = [(-(y_top - TIP_Y), y_top)]
    for a in np.linspace(math.radians(225), math.radians(315), n_arc):
        pts.append((rho * math.cos(a), cy + rho * math.sin(a)))
    pts.append(((y_top - TIP_Y), y_top))
    return pts


def inside_flap(x, y):
    rho = TIP_RAD
    cy = TIP_Y + rho * math.sqrt(2)
    yt = cy - rho / math.sqrt(2)
    lin_in = y >= TIP_Y + np.abs(x)
    circ_in = (x ** 2 + (y - cy) ** 2) <= rho ** 2
    return np.where(y < yt, circ_in, lin_in)


def prism(name, outline, z0, z1, mat_top, mat_side):
    """Extrude a CCW-or-CW 2D polygon; top/bottom one n-gon each, side quads."""
    n = len(outline)
    verts = [(x, y, z0) for x, y in outline] + [(x, y, z1) for x, y in outline]
    faces = [tuple(range(n - 1, -1, -1)), tuple(range(n, 2 * n))]
    mats = [0, 0]
    for i in range(n):
        j = (i + 1) % n
        faces.append((i, j, n + j, n + i)); mats.append(1)
    ob = mesh_obj(name, verts, faces, smooth=False)
    ob.data.materials.append(mat_top); ob.data.materials.append(mat_side)
    ob.data.polygons.foreach_set('material_index', mats)
    # make normals consistent
    import bmesh
    bm = bmesh.new(); bm.from_mesh(ob.data)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(ob.data); bm.free()
    return ob


# ================================================================== scene build
class Scene:
    pass


def build(args):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene
    S = Scene(); S.sc = sc
    sc.unit_settings.scale_length = 0.01
    sc.render.engine = 'CYCLES'
    sc.cycles.device = 'CPU'
    if args.threads:
        sc.render.threads_mode = 'FIXED'; sc.render.threads = args.threads
    sc.render.fps = FPS
    sc.frame_start, sc.frame_end = 1, NFR
    sc.render.resolution_x, sc.render.resolution_y = 1080, 1350
    sc.render.resolution_percentage = args.pct
    sc.cycles.samples = args.samples
    sc.cycles.use_adaptive_sampling = True
    sc.cycles.adaptive_threshold = 0.03
    sc.cycles.adaptive_min_samples = 8
    sc.render.use_persistent_data = True
    sc.cycles.denoising_input_passes = 'RGB_ALBEDO_NORMAL'
    sc.cycles.use_denoising = True
    sc.cycles.denoiser = 'OPENIMAGEDENOISE'
    sc.cycles.max_bounces = 4
    sc.cycles.diffuse_bounces = 2
    sc.cycles.glossy_bounces = 2
    sc.cycles.transmission_bounces = 2
    sc.cycles.transparent_max_bounces = 2
    sc.cycles.caustics_reflective = False
    sc.cycles.caustics_refractive = False
    sc.cycles.blur_glossy = 0.8
    sc.cycles.sample_clamp_indirect = 6.0
    sc.render.use_motion_blur = True
    sc.render.motion_blur_shutter = 0.5
    sc.render.image_settings.file_format = 'PNG'
    sc.render.image_settings.color_depth = '16'
    sc.render.film_transparent = False
    sc.view_settings.view_transform = 'AgX'
    for look in ('AgX - Medium High Contrast', 'Medium High Contrast'):
        try:
            sc.view_settings.look = look; break
        except Exception:
            pass
    sc.view_settings.exposure = args.exposure

    M = make_materials(); S.M = M

    # world: soft warm ambient
    w = bpy.data.worlds.new('world'); sc.world = w
    try:
        w.use_nodes = True
    except Exception:
        pass
    bg = [n for n in w.node_tree.nodes if n.type == 'BACKGROUND'][0]
    bg.inputs['Color'].default_value = (0.60, 0.53, 0.45, 1)
    bg.inputs['Strength'].default_value = args.world

    # camera
    cd = bpy.data.cameras.new('cam')
    cd.lens = CAM_LENS; cd.sensor_width = 36; cd.sensor_fit = 'AUTO'
    cd.clip_start = 1.0; cd.clip_end = 500
    cam = bpy.data.objects.new('cam', cd); sc.collection.objects.link(cam)
    loc = CAM_TARGET + CAM_D * Vector((0, -math.cos(CAM_EL), math.sin(CAM_EL)))
    cam.location = loc
    cam.rotation_euler = (CAM_TARGET - loc).to_track_quat('-Z', 'Y').to_euler()
    sc.camera = cam
    if args.fstop > 0:
        cd.dof.use_dof = True
        cd.dof.focus_distance = (loc - Vector((0, 0, 0.2))).length
        cd.dof.aperture_fstop = args.fstop
    bpy.context.view_layer.update()
    S.cam = cam

    def proj(p):
        return world_to_camera_view(sc, cam, Vector(p))

    def solve(fn, lo, hi, target, it=60):
        flo = fn(lo) - target
        for _ in range(it):
            mid = 0.5 * (lo + hi); fm = fn(mid) - target
            if (fm > 0) == (flo > 0):
                lo, flo = mid, fm
            else:
                hi = mid
        return 0.5 * (lo + hi)

    # envelope edges where the reference has them (top 4.4 %, bottom 11 % up)
    y_top = solve(lambda y: proj((0, y, 0)).y, 0.0, 20.0, 1 - 0.044)
    y_bot = solve(lambda y: proj((0, y, 0)).y, -15.0, 0.0, 0.11)
    S.z_hang = solve(lambda z: proj((0, 0, z)).y, 0.5, 30.0, 0.875)
    S.z_frame_top = solve(lambda z: proj((0, 0, z)).y, 0.5, 40.0, 1.0)
    print(f'layout: env y {y_bot:.2f}..{y_top:.2f}  drip hang z {S.z_hang:.2f}  frame-top z {S.z_frame_top:.2f}')
    S.y_top, S.y_bot = y_top, y_bot

    # envelope body (box) with softened edges
    X = 12.0
    body = prism('body', [(-X, y_bot), (X, y_bot), (X, y_top), (-X, y_top)], -ENV_T, 0.0, M['paper'], M['paper'])
    bev = body.modifiers.new('bev', 'BEVEL'); bev.width = 0.035; bev.segments = 3
    # flap with painted edge
    prism('flap', flap_outline(y_top), 0.0, Z_FLAP, M['paper'], M['edge'])
    # table
    tb = mesh_obj('table', [(-80, -80, -ENV_T), (80, -80, -ENV_T), (80, 80, -ENV_T), (-80, 80, -ENV_T)],
                  [(0, 1, 2, 3)], M['table'], smooth=False)

    # sun
    ld = bpy.data.lights.new('sun', 'SUN')
    ld.energy = args.sun
    ld.angle = math.radians(2.2)
    ld.color = (1.0, 0.93, 0.84)
    sun = bpy.data.objects.new('sun', ld); sc.collection.objects.link(sun)
    d_from = Vector((SUN_AZ.x * math.cos(SUN_EL), SUN_AZ.y * math.cos(SUN_EL), math.sin(SUN_EL)))
    sun.rotation_euler = (-d_from).to_track_quat('-Z', 'Y').to_euler()

    # reflection-only soft boxes (give metal & wax something to reflect)
    def card(name, pos, sx, sy, strength, col=(1, 0.96, 0.9)):
        m, nt, p = nodes_mat(name + '_m')
        nt.nodes.remove(p)
        em = nt.nodes.new('ShaderNodeEmission')
        em.inputs['Color'].default_value = col + (1,)
        em.inputs['Strength'].default_value = strength
        out = [n for n in nt.nodes if n.type == 'OUTPUT_MATERIAL'][0]
        nt.links.new(em.outputs[0], out.inputs['Surface'])
        try:
            m.cycles.emission_sampling = 'NONE'
        except Exception:
            pass
        ob = mesh_obj(name, [(-sx, -sy, 0), (sx, -sy, 0), (sx, sy, 0), (-sx, sy, 0)], [(0, 1, 2, 3)], m, smooth=False)
        ob.location = Vector(pos)
        ob.rotation_euler = (Vector((0, 0, 3)) - Vector(pos)).to_track_quat('Z', 'Y').to_euler()
        ob.visible_camera = False; ob.visible_diffuse = False; ob.visible_shadow = False
        ob.visible_transmission = False; ob.visible_volume_scatter = False
        return ob
    card('box_key', (14, 26, 26), 14, 9, 9.0)
    card('box_left', (-30, 4, 12), 3, 14, 4.0)
    card('box_front', (6, -32, 26), 12, 4, 1.6)
    card('box_top', (0, 0, 45), 10, 10, 1.2)

    # ---------------- wax heightfield (press / seal)
    build_wax_grid(S, args.grid)
    # ---------------- drip metaballs
    mb = bpy.data.metaballs.new('drip')
    mb.threshold = 0.6; mb.resolution = 0.05; mb.render_resolution = args.mbres
    mob = bpy.data.objects.new('drip', mb); sc.collection.objects.link(mob)
    mob.data.materials.append(M['wax'])
    S.mb, S.mob = mb, mob
    # ---------------- stamp
    build_stamp(S)
    animate_stamp(S)
    return S


# ================================================================== wax grid
def build_wax_grid(S, N):
    E = 2.0
    xs = np.linspace(-E, E, N)
    X, Y = np.meshgrid(xs, xs)
    S.gX, S.gY = X, Y
    S.gR = np.hypot(X, Y)
    S.gT = np.arctan2(Y, X)
    paper = np.where(inside_flap(X, Y), Z_FLAP, 0.0)
    S.paper = paper
    cell = xs[1] - xs[0]
    S.base = ndi.gaussian_filter(paper, 0.05 / cell)
    th = S.gT
    S.Rth = (1.60 + 0.055 * np.sin(2 * th + 0.5) + 0.045 * np.sin(3 * th + 2.1)
             + 0.028 * np.sin(5 * th + 4.0) + 0.012 * np.sin(11 * th + 1.0) + 0.006 * np.sin(17 * th + 3))
    S.crest = (ZF_FINAL + 0.10 + 0.022 * np.sin(3 * th + 1.0) + 0.014 * np.sin(7 * th + 2.0)
               + 0.008 * np.sin(13 * th + 0.3))
    rng = np.random.default_rng(7)
    nz = ndi.zoom(rng.normal(size=(26, 26)), N / 26, order=3)[:N, :N]
    S.noise = 0.006 * nz / np.abs(nz).max()
    S.noise = S.noise * (0.25 + 0.75 * ss(R_FACE - 0.1, R_FACE + 0.1, np.hypot(X, Y)))
    # relief: border ring + monogram
    r = S.gR
    ring = ss(0.0, 1.0, 1 - (np.abs(r - 1.045) - 0.022) / 0.018)
    sdf = np.load(os.path.join(HERE, 'logo_sdf.npy'))
    Hs, Ws = sdf.shape
    LW = 1.62
    LH = LW * Hs / Ws
    u = (X + LW / 2) / LW * (Ws - 1)
    v = (LH / 2 - Y) / LH * (Hs - 1)
    sd = ndi.map_coordinates(sdf, [v.ravel(), u.ravel()], order=1, cval=-50.0).reshape(X.shape)
    logo = ss(0.0, 1.0, (sd + 1.3 + 0.6) / 2.6)
    S.relief = (np.maximum(ring * 0.045, logo * 0.060)) * (r < R_FACE - 0.04)
    # mesh
    me = bpy.data.meshes.new('wax')
    nv = N * N
    me.vertices.add(nv)
    co = np.stack([X.ravel(), Y.ravel(), np.full(nv, -0.05)], 1).astype(np.float32)
    me.vertices.foreach_set('co', co.ravel())
    ii = np.arange(nv).reshape(N, N)
    q = np.stack([ii[:-1, :-1], ii[:-1, 1:], ii[1:, 1:], ii[1:, :-1]], -1).reshape(-1, 4)
    nf = len(q)
    me.loops.add(nf * 4)
    me.loops.foreach_set('vertex_index', q.ravel().astype(np.int32))
    me.polygons.add(nf)
    me.polygons.foreach_set('loop_start', np.arange(0, nf * 4, 4, dtype=np.int32))
    me.update(); me.validate()
    me.shade_smooth()
    ob = bpy.data.objects.new('waxgrid', me)
    S.sc.collection.objects.link(ob)
    me.materials.append(S.M['wax'])
    S.wax, S.N = ob, N


def wax_surface(S, zf, s, rel_amt):
    """Absolute z of the wax top: dome squashed by a stamp face at zf, spread s in [0,1]."""
    r, paper = S.gR, S.paper
    A, C, zc = dome_params(*DOME[-1])
    a0 = DOME[-1][0]
    Rs = a0 + (S.Rth - a0) * ease_out(s) if np.isscalar(s) else None
    f = Rs / a0
    q = np.clip(1 - (r / f) ** 2 / A ** 2, -1, 1)
    dome = zc + C * np.sign(q) * np.sqrt(np.abs(q))
    z_in = np.minimum(dome, zf)
    plateau = (dome >= zf - 1e-5) & (r < R_FACE)
    z = z_in + np.where(plateau, S.relief * rel_amt, 0.0)
    # rim squeezed out around the stamp edge
    L = Rs - R_FACE
    if np.any(L > 0.01):
        Ls = np.maximum(L, 0.01)
        u = (r - R_FACE) / Ls
        crest = zf + (S.crest - ZF_FINAL) * s
        base_u = zf + (crest - zf) * ss(0.0, 0.25, u)
        e = np.clip((u - 0.42) / 0.58, 0, None)
        edge = np.sqrt(np.clip(1 - e ** 2.4, 0, 1))
        rim = S.base + (base_u - S.base) * edge
        rim = np.where(u > 1, S.base - 0.25 * (u - 1), rim)
        rim = np.where((u >= 0) & (L > 0.01), rim, -1.0)
        z = np.maximum(z, rim)
    wax_mask = z > S.base + 1e-4
    z = z + np.where(wax_mask, S.noise * ss(0.0, 0.02, z - S.base), 0.0)
    z = np.where(z > paper - 0.02, z, paper - 0.02)
    return z


def set_wax(S, z):
    co = np.stack([S.gX.ravel(), S.gY.ravel(), z.ravel()], 1).astype(np.float32)
    me = S.wax.data
    me.vertices.foreach_set('co', co.ravel())
    me.update()


# ================================================================== stamp
def build_stamp(S):
    M = S.M
    root = bpy.data.objects.new('stamp', None)
    S.sc.collection.objects.link(root)
    S.stamp = root
    head = [(0, 0), (1.17, 0), (1.215, 0.01), (1.245, 0.04), (R_STAMP, 0.06), (R_STAMP, 0.50),
            (1.243, 0.545), (1.225, 0.575), (1.19, 0.595), (1.08, 0.605), (1.05, 0.62)]
    for z in np.linspace(0.65, 1.30, 14):
        head.append((0.60 + 0.43 * ((1.30 - z) / 0.65) ** 1.9, z))
    head += [(0.625, 1.35), (0.665, 1.40), (0.690, 1.46), (0.690, 1.50), (0.668, 1.56),
             (0.625, 1.61), (0.600, 1.66), (0.600, 1.74), (0, 1.74)]
    h = lathe('stamp_head', head, seg=160, mats=[M['metal']], sharp_deg=38)
    h.parent = root
    zc = np.array([1.70, 2.20, 2.90, 3.15, 3.5, 4.2, 4.9, 5.5, 6.2, 6.7, 7.3, 8.6, 10.0, 10.9, 11.3, 11.45, 11.52])
    rc = np.array([0.565, 0.575, 0.585, 0.53, 0.58, 0.86, 1.00, 0.94, 0.66, 0.52, 0.56, 0.72, 0.82, 0.80, 0.62, 0.30, 0.0])
    f = PchipInterpolator(zc, rc)
    zz = np.concatenate([[1.70], np.arange(1.72, 2.88, 0.04), [2.90, 2.93, 2.97, 3.00, 3.04],
                         np.arange(3.10, 11.50, 0.05), [11.52]])
    prof = [(0, 1.70)] + [(float(f(z)), float(z)) for z in zz]
    # small bead between grip and baluster
    prof = [(r + (0.04 if 2.92 <= z <= 3.01 else 0.0), z) for r, z in prof]
    hd = lathe('stamp_handle', prof, seg=128, mats=[M['lacquer'], M['grip']],
               mat_fn=lambda z: 1 if z < 2.91 else 0, sharp_deg=50)
    hd.parent = root


def stamp_pose(t):
    """location of face centre & euler rotation."""
    P_out = Vector((-4.2, 3.2, 10.5))
    P_in = Vector((-1.6, 1.2, 4.2))
    if t < 3.95:
        return P_out, (0, math.radians(-24), 0), False
    if t < 4.75:
        k = ease_out((t - 3.95) / 0.80)
        # quadratic bezier P_out -> ctrl -> (0,0,1.0)
        p0, p1, p2 = P_out, P_in, Vector((0, 0, 1.0))
        p = (1 - k) ** 2 * p0 + 2 * (1 - k) * k * p1 + k ** 2 * p2
        tilt = math.radians(-24) * (1 - k) ** 1.5
        return p, (0, tilt, 0), True
    if t < 4.90:
        k = ease_io((t - 4.75) / 0.15)
        return Vector((0, 0, 1.0 + (0.43 - 1.0) * k)), (0, 0, 0), True
    if t < 5.10:
        k = ease_out((t - 4.90) / 0.20)
        return Vector((0, 0, 0.43 + (ZF_FINAL - 0.43) * k)), (0, 0, 0), True
    if t < 7.25:
        return Vector((0, 0, ZF_FINAL)), (0, 0, 0), True
    if t < 7.62:
        k = (t - 7.25) / 0.37
        lift = ease_in(min(k / 0.35, 1.0))
        p = Vector((0, 0, ZF_FINAL + 1.4 * lift))
        k2 = ease_in(max(0.0, (k - 0.2) / 0.8))
        p = p.lerp(P_out + Vector((0, 0.5, 0.5)), k2)
        return p, (0, math.radians(-22) * k2, 0), True
    return P_out + Vector((0, 0.5, 0.5)), (0, math.radians(-22), 0), False


def animate_stamp(S):
    st = S.stamp
    for f in range(0, NFR + 2):
        t = (f - 1) / FPS
        p, rot, _ = stamp_pose(t)
        st.location = p; st.rotation_euler = rot
        st.keyframe_insert('location', frame=f)
        st.keyframe_insert('rotation_euler', frame=f)
    ad = st.animation_data
    try:
        fcs = ad.action.fcurves
    except Exception:
        fcs = []
        for layer in ad.action.layers:
            for strip in layer.strips:
                for cb in strip.channelbags:
                    fcs += list(cb.fcurves)
    for fc in fcs:
        for kp in fc.keyframe_points:
            kp.interpolation = 'LINEAR'


def stamp_face_z(t):
    p, rot, vis = stamp_pose(t)
    return p.z


# ================================================================== drips (metaballs)
DROPS = [dict(g0=0.72, fall=1.20, rb=0.30, off=(0.03, 0.02)),
         dict(g0=1.50, fall=2.10, rb=0.27, off=(-0.03, 0.03)),
         dict(g0=2.32, fall=2.85, rb=0.27, off=(0.02, -0.02))]
T_FALL = 0.20
RETRACT = (3.55, 3.95)          # last hanging drop pulled up out of frame
DOME_SET = 0.18


def chain_R(rho, delta):
    """element radius for a dense ball chain (spacing delta) to have iso radius rho."""
    # rho = R*sqrt(1-(0.3282*delta/R)^(2/7)) solved by bisection (vectorised)
    rho = np.asarray(rho, float)
    lo, hi = rho.copy(), rho * 6 + delta
    for _ in range(40):
        mid = 0.5 * (lo + hi)
        g = mid * np.sqrt(np.clip(1 - (0.3282 * delta / mid) ** (2 / 7), 0, 1))
        lo = np.where(g < rho, mid, lo); hi = np.where(g < rho, hi, mid)
    return 0.5 * (lo + hi)


def dome_state(t):
    """(a, H, wobble) of the wax dome at time t, or None before the first landing."""
    a, H = 0.0, 0.0
    wob = 0.0
    for i, d in enumerate(DROPS):
        tl = d['fall'] + T_FALL
        if t < tl:
            break
        k = ease_out((t - tl) / DOME_SET)
        pa, pH = (0.0, 0.0) if i == 0 else DOME[i - 1]
        a = pa + (DOME[i][0] - pa) * k
        H = pH + (DOME[i][1] - pH) * k
        dt = t - tl
        wob = 0.07 * math.exp(-dt / 0.16) * math.sin(2 * math.pi * dt / 0.22) if dt > 0.05 else 0.0
    if a <= 1e-4:
        return None
    return a, H, wob


def drip_elements(S, t):
    """Return list of (type, co, radius, size) metaball elements at time t."""
    els = []
    zh = S.z_hang
    z_far = S.z_frame_top + 2.5
    delta = 0.035
    # vertical offset of the whole source (entry at start / exit at end)
    dome = dome_state(t)
    if t < 0.30:
        return els, dome
    src_off = 0.0
    if t < 0.70:
        src_off = (z_far - zh + 0.6) * (1 - ease_out((t - 0.30) / 0.40))
    if t > RETRACT[0]:
        src_off = (z_far - zh + 1.0) * ease_in((t - RETRACT[0]) / (RETRACT[1] - RETRACT[0]))
        if t > RETRACT[1]:
            return els, dome
    # current hanging bulb size
    rb_rest = 0.17
    rb = 0.15
    falling = None
    seq = DROPS + [dict(g0=3.10, fall=99, rb=0.24, off=(0, 0))]
    prev_fall_end = 0.0
    for d in seq:
        if t < d['g0']:
            rb = rb_rest if prev_fall_end else 0.15
            break
        if t < d['fall']:
            k = ease_io((t - d['g0']) / (d['fall'] - d['g0']))
            rb = rb_rest + (d['rb'] - rb_rest) * k
            break
        if t < d['fall'] + T_FALL + 0.35:
            falling = d
        prev_fall_end = d['fall']
        rb = rb_rest
    # column above the bulb (thick neck rising out of frame)
    zb = zh + src_off - 0.35 * rb   # bulb sags as it grows
    wob = 0.015 * math.sin(t * 9.0)
    col_rho = 0.19
    dcol = 0.012
    zs = np.arange(zb - 0.97 * rb, z_far + src_off + 0.2, dcol)
    dz = zs - zb
    bulb = rb * np.sqrt(np.clip(1 - (dz / rb) ** 2, 0, 1))
    col = col_rho * np.sqrt(np.clip((dz + 0.3 * rb) / 0.35, 0, 1)) * (1 + 0.04 * np.clip(dz, 0, 4))
    kk = 45.0
    rho = np.log(np.exp(kk * bulb) + np.exp(kk * col)) / kk
    rho = np.where(dz < -0.9 * rb, bulb, rho)
    xs = np.full(len(zs), wob) * np.clip(1 - dz / 3, 0, 1)
    R = chain_R(np.maximum(rho, 1e-3), dcol)
    for z, x, rr in zip(zs, xs, R):
        if rr > 0.015:
            els.append(('BALL', (x, 0, z), rr, None))
    # a falling drop + its stream
    if falling is not None:
        d = falling
        tau = t - d['fall']
        ox, oy = d['off']
        z_top_dome = (Z_FLAP + (dome[1] if dome else 0.0))
        z_land = z_top_dome + d['rb'] * 0.15
        z0 = zh - 0.25 * d['rb']
        rbf = d['rb']
        if tau < T_FALL:
            k = (tau / T_FALL) ** 2
            zc = z0 + (z_land - z0) * k
            rcur = rbf
        else:
            tl = tau - T_FALL
            sink = ease_out(min(tl / 0.12, 1))
            zc = z_land - sink * rbf * 0.9
            rcur = rbf * (1 - sink) ** 0.7
        x_off = ox * min(tau / T_FALL, 1)
        y_off = oy * min(tau / T_FALL, 1)
        if rcur > 0.02:
            els.append(('BALL', (x_off, y_off, zc), rcur / K_MB * 0.93, None))
        # stream between source bulb and falling drop
        top = zb + 0.05
        bot = zc + rcur * 0.4
        t_pinch = T_FALL + 0.07
        if bot < top - 0.05:
            delta = 0.012
            n = max(2, int((top - bot) / delta))
            zz = np.linspace(top, bot, n)
            xi = (top - zz) / max(top - bot, 1e-3)          # 0 at source, 1 at drop
            stretch = min(tau / T_FALL, 1.0)
            dtop = (top - zz)
            neck = 0.075 * (1 - 0.5 * stretch)
            rho = neck + (0.17 - neck) * np.exp(-dtop / 0.22) + 0.9 * neck * np.exp(-(1 - xi) / 0.10)
            if tau > t_pinch:
                tp = tau - t_pinch
                # upper part retracts upward, lower part falls into the dome
                up_end = 0.28 + tp * 3.5
                low_start = 0.32 + (tp / 0.16) ** 2
                keep = (xi < 0.30 * max(0, 1 - tp / 0.12)) | (xi > min(low_start, 1.01))
                rho = np.where(keep, rho * (1 - min(tp / 0.25, 1)), 0)
            R = chain_R(np.maximum(rho, 1e-4), delta)
            for z, x, rr in zip(zz, xi, R):
                if rr > 0.01 and rr > delta * 0.6:
                    els.append(('BALL', (x_off * x, y_off * x, z), rr, None))
    return els, dome


def set_metaballs(S, t):
    els, dome = drip_elements(S, t)
    mb = S.mb
    mb.elements.clear()
    if dome is not None:
        a, H, wob = dome
        A, C, zc = dome_params(a, H)
        C2 = C * (1 + wob); A2 = A * (1 - 0.5 * wob)
        zc2 = Z_FLAP - 0.15 * C2
        e = mb.elements.new(type='ELLIPSOID')
        e.co = (0, 0, zc2); e.radius = A2 / K_MB; e.stiffness = 2.0
        e.size_x = 1.0; e.size_y = 1.0; e.size_z = C2 / A2
    for typ, co, rad, size in els:
        e = mb.elements.new(type=typ)
        e.co = co; e.radius = float(rad); e.stiffness = 2.0
    return len(mb.elements)


# ================================================================== per-frame state
T_CONTACT = 4.90
STATIC = [(1, 9), (162, 218), (230, 270)]   # frame ranges that are identical to their first frame


def update(S, f):
    t = (f - 1) / FPS
    S.sc.frame_set(f)
    _, _, vis = stamp_pose(t)
    for ch in S.stamp.children:
        ch.hide_render = not vis
    wax_bsdf = S.M['wax_bsdf']
    if t < T_CONTACT:
        n = set_metaballs(S, t)
        S.mob.hide_render = n == 0
        S.wax.hide_render = True
        wax_bsdf.inputs['Roughness'].default_value = 0.12
    else:
        S.mb.elements.clear()
        S.mob.hide_render = True
        S.wax.hide_render = False
        zf = max(stamp_face_z(t), ZF_FINAL) if t < 7.3 else ZF_FINAL
        # spread follows the press with a little viscous lag
        s_press = (0.43 - zf) / (0.43 - ZF_FINAL)
        s_lag = ease_out((t - T_CONTACT) / 0.32)
        s = min(1.0, 0.65 * s_press + 0.35 * s_lag) if t < 5.3 else 1.0
        rel = ss(0.6, 1.0, s)
        set_wax(S, wax_surface(S, zf, s, float(rel)))
        k = ss(T_CONTACT, 5.35, t)
        wax_bsdf.inputs['Roughness'].default_value = float(0.12 + 0.20 * k)
    return t


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--out', required=True)
    ap.add_argument('--start', type=int, default=1)
    ap.add_argument('--end', type=int, default=NFR)
    ap.add_argument('--step', type=int, default=1)
    ap.add_argument('--frames', default='')
    ap.add_argument('--pct', type=int, default=100)
    ap.add_argument('--samples', type=int, default=64)
    ap.add_argument('--grid', type=int, default=960)
    ap.add_argument('--mbres', type=float, default=0.014)
    ap.add_argument('--sun', type=float, default=7.0)
    ap.add_argument('--world', type=float, default=0.16)
    ap.add_argument('--exposure', type=float, default=0.0)
    ap.add_argument('--skip-existing', action='store_true')
    ap.add_argument('--fstop', type=float, default=0.0)
    ap.add_argument('--threads', type=int, default=0)
    args = ap.parse_args()
    os.makedirs(args.out, exist_ok=True)
    S = build(args)
    frames = [int(x) for x in args.frames.split(',')] if args.frames else list(range(args.start, args.end + 1, args.step))
    import time
    import shutil
    for f in frames:
        path = os.path.join(args.out, f'f_{f:04d}.png')
        if args.skip_existing and os.path.exists(path):
            continue
        hold = [a for a, b in STATIC if a < f <= b]
        if hold and not args.frames:
            src = os.path.join(args.out, f'f_{hold[0]:04d}.png')
            if os.path.exists(src):
                shutil.copyfile(src, path); continue
        t0 = time.time()
        t = update(S, f)
        S.sc.render.filepath = path
        bpy.ops.render.render(write_still=True)
        print(f'frame {f} t={t:.2f}s  {time.time() - t0:.1f}s', flush=True)


if __name__ == '__main__':
    main()
