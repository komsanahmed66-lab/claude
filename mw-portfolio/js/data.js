/* ------------------------------------------------------------------
   MW — portfolio content.
   To add work: drop the file in assets/work/ and add a line below.
   Images:  { src: 'assets/work/name.webp', w: 1600, h: 900, place: '…', note: '…', alt: '…' }
   Videos:  add  video: 'assets/work/name.mp4'  (src then acts as the poster image)
   Films:   add an entry to films below (concept: true puts it in the Spotlight, marked as a concept): a full film with sound (src), a short silent loop (preview)
            and a still (poster). Keep the full film around 1080p H.264 so it plays on every phone.
------------------------------------------------------------------- */
window.MW_WORK = {
  films: [
    { id: 'f33', title: 'Business in Egypt', client: 'FTHIRTYTHREE', kind: 'Brand film', length: '0:33',
      src: 'assets/films/f33-business.mp4', preview: 'assets/films/f33-business-preview.mp4', poster: 'assets/films/f33-business-poster.webp',
      alt: 'A man in a black FTHIRTYTHREE hoodie drives a dark sports car onto an airfield and boards a private jet with the F33 logo' },
    { id: 'night-run', title: 'Night run', client: 'Dubai', kind: 'Automotive film', length: '0:34',
      src: 'assets/films/night-run.mp4', preview: 'assets/films/night-run-preview.mp4', poster: 'assets/films/night-run-poster.webp',
      alt: 'A red sports car speeding down a highway between Dubai skyscrapers at night, filmed from the air and from inside the car' },
    { id: 'luhv', concept: true, title: 'Table for two', client: 'LUHV', kind: 'Restaurant film', length: '0:52',
      src: 'assets/films/luhv-dinner.mp4', preview: 'assets/films/luhv-dinner-preview.mp4', poster: 'assets/films/luhv-dinner-poster.webp',
      alt: 'A couple at dinner in a dim, candlelit restaurant; a plate flips and the fries fly across the room while the whole room watches' },
    { id: 'azza', concept: true, title: 'Written in silver', client: 'Azza Fahmy', kind: 'Jewellery film', length: '0:20',
      src: 'assets/films/azza-fahmy.mp4', preview: 'assets/films/azza-fahmy-preview.mp4', poster: 'assets/films/azza-fahmy-poster.webp',
      alt: 'A calligraphy stroke turns into a silver cuff of Arabic letters, worn by a woman in a black dress by a window at night' }
  ],
  f33: [
    { src: 'assets/work/f33-01.webp', w: 2000, h: 1129, place: 'Giza Plateau', note: 'Two classics, four looks', alt: 'Four models in knitwear and zip hoodies sitting on a black and a silver vintage convertible in front of a pyramid' },
    { src: 'assets/work/f33-02.webp', w: 1600, h: 903, place: 'Karnak', note: 'Red and black, between the columns', alt: 'Two men in cropped red and black zip hoodies and wide white trousers leaning on a carved temple column' },
    { src: 'assets/work/f33-03.webp', w: 2000, h: 1129, place: 'Abu Simbel', note: 'Inside the great temple', alt: 'A man in a black hoodie tracksuit standing between colossal statues inside a sandstone temple' },
    { src: 'assets/work/f33-04.webp', w: 2000, h: 1129, place: 'Giza, dusk', note: 'Red carpet, open desert', alt: 'A woman in a burgundy striped off-shoulder sweater doing her make-up on a chair on a red rug, pyramids at dusk behind' },
    { src: 'assets/work/f33-05.webp', w: 2000, h: 1129, place: 'Giza', note: 'Two tones, one set', alt: 'Two men in black and heather-grey hoodie tracksuits standing in front of pyramid stones' },
    { src: 'assets/work/f33-06.webp', w: 1600, h: 903, place: 'Karnak', note: 'Close, after hours', alt: 'Close portrait of a man in a black hood sitting against a carved column at night' },
    { src: 'assets/work/f33-07.webp', w: 1600, h: 903, place: 'The museum', note: 'Face to face with gold', alt: 'A woman in a pink cable-knit polo sweater beside a golden pharaoh mask in a glass case' },
    { src: 'assets/work/f33-08.webp', w: 2000, h: 1129, place: 'Giza', note: 'On the stones', alt: 'A man in a heather-grey hoodie tracksuit standing on large limestone blocks with a pyramid behind' },
    { src: 'assets/work/f33-09.webp', w: 1600, h: 903, place: 'Hieroglyph hall', note: 'Pink and black knit', alt: 'Two women in pink and black knit polo sweaters and white jeans in front of a wall of hieroglyphs' },
    { src: 'assets/work/f33-10.webp', w: 1600, h: 903, place: 'Karnak', note: 'Leaning on history', alt: 'A man in a red zip hoodie and wide white trousers leaning on the base of a temple column' },
    { src: 'assets/work/f33-11.webp', w: 1600, h: 903, place: 'The museum', note: 'Stripes and sarcophagi', alt: 'A woman in a black, cream and burgundy striped sweater beside golden sarcophagi in a museum' },
    { src: 'assets/work/f33-12.webp', w: 1600, h: 903, place: 'Karnak', note: 'Hall of columns', alt: 'A man in a black hoodie and white trousers sitting on a stone base among giant temple columns' }
  ],

  // ZAM Studios — the same pose in each colourway (used by the swatch switcher)
  zamSwatches: [
    { name: 'Burgundy', color: '#4d1c23', src: 'assets/work/zam-03.webp', w: 1275, h: 1700, alt: 'A model in a burgundy cropped zip hoodie and wide joggers in front of a blue velvet sofa and an orange arc lamp' },
    { name: 'Charcoal', color: '#3e3d44', src: 'assets/work/zam-04.webp', w: 1275, h: 1700, alt: 'A model in a charcoal cropped zip hoodie and wide joggers in front of a blue velvet sofa and an orange arc lamp' },
    { name: 'Heather grey', color: '#c6c0c4', src: 'assets/work/zam-05.webp', w: 1275, h: 1700, alt: 'A model in a heather-grey cropped zip hoodie and wide joggers in front of a blue velvet sofa and an orange arc lamp' }
  ],
  zamMore: [
    { src: 'assets/work/zam-01.webp', w: 1275, h: 1700, place: 'Velvet room', note: 'The lamp shot', alt: 'A laughing model in a heather-grey tracksuit standing on a blue velvet sofa, holding an orange arc lamp' },
    { src: 'assets/work/zam-02.webp', w: 1275, h: 1700, place: 'Velvet room', note: 'Hood up', alt: 'A model pulling up the hood of a charcoal cropped zip hoodie in front of blue velvet curtains' },
    { src: 'assets/work/zam-06.webp', w: 1283, h: 1700, place: 'Velvet room', note: 'Profile', alt: 'A model in a charcoal tracksuit standing in profile on a red shag rug by a blue velvet sofa' }
  ],

  // HHK Perfumes — RICHE campaign (stacked frames). fx = where the product sits across the frame, used for phone crops
  hhk: [
    { src: 'assets/work/hhk-01.webp', w: 2000, h: 1129, fx: '49%', place: 'The salon', note: 'Candlelight and white roses', alt: 'A bottle of HHK RICHE perfume and its burgundy box on a marble ledge among white roses, a chandelier glowing behind' },
    { src: 'assets/work/hhk-02.webp', w: 2000, h: 1129, fx: '48%', place: 'Golden hour', note: 'On the terrace', alt: 'The RICHE bottle and its burgundy box on a stone wall at sunset, white arches behind' },
    { src: 'assets/work/hhk-03.webp', w: 2000, h: 1129, fx: '54%', place: 'The courtyard', note: 'Poolside, late afternoon', alt: 'The burgundy box and the RICHE bottle on a travertine ledge above a courtyard pool lined with arches' },
    { src: 'assets/work/hhk-04.webp', w: 2000, h: 1129, fx: '56%', place: 'The notes', note: 'Oud wood and amber', alt: 'The RICHE bottle and box on dark wood beside pieces of oud wood and a polished amber stone' },
    { src: 'assets/work/hhk-05.webp', w: 2000, h: 1129, fx: '50%', place: 'In hand', note: 'Silk cuff, red lacquer', alt: 'A hand with long red nails and a cream silk cuff holding the RICHE bottle up in warm light' }
  ],

  // "Real or AI?" rounds (indexes into f33)
  quiz: [7, 6, 2, 3]
};
