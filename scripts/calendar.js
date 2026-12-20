(() => {
  const CROPS = [
    { key: "paddy", icon: "🌾", en: "Paddy", kn: "ಭತ್ತ" },
    { key: "wheat", icon: "🌿", en: "Wheat", kn: "ಗೋಧಿ" },
    { key: "vegetables", icon: "🍅", en: "Tomato & Vegetables", kn: "ಟೊಮೆಟೊ ಮತ್ತು ತರಕಾರಿಗಳು" },
    { key: "sugarcane", icon: "🎋", en: "Sugarcane", kn: "ಕಬ್ಬು" },
    { key: "maize", icon: "🌽", en: "Maize", kn: "ಮೆಕ್ಕೆಜೋಳ" },
    { key: "cotton", icon: "☁️", en: "Cotton", kn: "ಹತ್ತಿ" },
    { key: "fruits", icon: "🍌", en: "Banana & Mango", kn: "ಬಾಳೆ ಮತ್ತು ಮಾವು" },
    { key: "areca", icon: "🌴", en: "Areca", kn: "ಅಡಿಕೆ" },
    { key: "coffee", icon: "☕", en: "Coffee", kn: "ಕಾಫಿ" },
    { key: "pepper", icon: "🫘", en: "Pepper", kn: "ಕರಿಮೆಣಸು" }
  ];

  const DEFAULT_SELECTED = ["paddy", "wheat", "vegetables", "sugarcane"];

  const MONTHS = [
    {
      en: "January", kn: "ಜನವರಿ", seasonEn: "Winter / Rabi", seasonKn: "ಚಳಿಗಾಲ / ಹಿಂಗಾರು",
      paddy: { stageEn: "Rabi / Summer nursery", stageKn: "ಹಿಂಗಾರು / ಬೇಸಿಗೆ ನರ್ಸರಿ", tipEn: "Where water is available for summer paddy, prepare raised nursery beds and test seed germination before sowing.", tipKn: "ಬೇಸಿಗೆ ಭತ್ತಕ್ಕೆ ನೀರಿದ್ದರೆ ಎತ್ತರದ ನರ್ಸರಿ ಮಡಿ ಮಾಡಿ, ಬಿತ್ತನೆಗೆ ಮುನ್ನ ಬೀಜದ ಮೊಳಕೆ ಪರೀಕ್ಷಿಸಿ." },
      wheat: { stageEn: "Tillering & irrigation", stageKn: "ಕವಲು ಮತ್ತು ನೀರಾವರಿ", tipEn: "Give timely light irrigation during active tillering. Check leaves for early yellow rust or weed growth.", tipKn: "ಕವಲು ಒಡೆಯುವ ಸಮಯದಲ್ಲಿ ಹಗುರ ನೀರಾವರಿ ಕೊಡಿ. ಎಲೆಗಳಲ್ಲಿ ತುಕ್ಕು ರೋಗ ಮತ್ತು ಕಳೆಗಳನ್ನು ಗಮನಿಸಿ." },
      vegetables: { stageEn: "Cool-season care", stageKn: "ಚಳಿಗಾಲದ ತರಕಾರಿ ಆರೈಕೆ", tipEn: "Harvest cabbage, cauliflower, carrot, and winter greens on time. Stake tomato plants and protect nurseries from cold nights.", tipKn: "ಎಲೆಕೋಸು, ಹೂಕೋಸು, ಕ್ಯಾರೆಟ್ ಮತ್ತು ಸೊಪ್ಪನ್ನು ಸಮಯಕ್ಕೆ ಕೊಯ್ಲು ಮಾಡಿ. ಟೊಮೆಟೊ ಗಿಡಗಳಿಗೆ ಆಧಾರ ಕಡ್ಡಿ ಕಟ್ಟಿ." },
      sugarcane: { stageEn: "Harvest & spring prep", stageKn: "ಕೊಯ್ಲು ಮತ್ತು ವಸಂತ ಸಿದ್ಧತೆ", tipEn: "Harvest mature cane when stalks are sweet and dry. Prepare furrows and healthy two-bud setts for spring planting.", tipKn: "ಬಲಿತ ಕಬ್ಬು ಕೊಯ್ಲು ಮಾಡಿ. ಹೊಸ ನಾಟಿಗೆ ಸಾಲುಗಳನ್ನು ಮತ್ತು ಆರೋಗ್ಯಕರ ಬೀಜ ಕಡ್ಡಿಗಳನ್ನು ಸಿದ್ಧಪಡಿಸಿ." },
      maize: { stageEn: "Rabi flowering care", stageKn: "ಹಿಂಗಾರು ಹೂ ಬಿಡುವ ಹಂತ", tipEn: "Keep soil moist during tasseling and silking for good grain filling. Watch whorls for fall armyworm damage.", tipKn: "ಕಾಳು ಚೆನ್ನಾಗಿ ಕಟ್ಟಲು ಹೂ ಬಿಡುವಾಗ ತೇವಾಂಶ ಕಾಪಾಡಿ. ಸುಳಿ ಹುಳುವಿನ ಬಗ್ಗೆ ಎಚ್ಚರಿಕೆ ಇರಲಿ." },
      cotton: { stageEn: "Late picking", stageKn: "ಕೊನೆಯ ಹತ್ತಿ ಬಿಡಿಸುವಿಕೆ", tipEn: "Finish clean picking in dry weather and store lint separately by quality. Plan stalk removal after the final pick.", tipKn: "ಒಣ ಹವೆಯಲ್ಲಿ ಉಳಿದ ಹತ್ತಿ ಬಿಡಿಸಿ. ಕೊನೆಯ ಕೊಯ್ಲಿನ ನಂತರ ದಂಟುಗಳನ್ನು ತೆರವುಗೊಳಿಸಲು ಸಿದ್ಧರಾಗಿ." },
      fruits: { stageEn: "Mango flowering & banana care", stageKn: "ಮಾವು ಹೂ ಮತ್ತು ಬಾಳೆ ಆರೈಕೆ", tipEn: "Watch mango blossoms for powdery mildew or hoppers. Keep banana basins mulched and water gently in cool dry weather.", tipKn: "ಮಾವಿನ ಹೂವುಗಳಲ್ಲಿ ಬೂದಿ ರೋಗ ಮತ್ತು ಜಿಗಿ ಹುಳು ಗಮನಿಸಿ. ಬಾಳೆ ಬುಡಕ್ಕೆ ಮುಚ್ಚಿಗೆ ಹಾಕಿ ಹಗುರ ನೀರು ಕೊಡಿ." },
      areca: { stageEn: "Harvest & irrigation", stageKn: "ಕೊಯ್ಲು ಮತ್ತು ನೀರಾವರಿ", tipEn: "Continue regular drip or basin watering every 5–7 days. Finish harvesting ripe bunches and dry nuts properly.", tipKn: "ಪ್ರತಿ 5–7 ದಿನಗಳಿಗೆ ಒಮ್ಮೆ ನೀರು ಕೊಡಿ. ಹಣ್ಣಾದ ಅಡಿಕೆ ಕೊಯ್ಲು ಮಾಡಿ ಚೆನ್ನಾಗಿ ಒಣಗಿಸಿ." },
      coffee: { stageEn: "Arabica harvest", stageKn: "ಅರೇಬಿಕಾ ಕಾಫಿ ಕೊಯ್ಲು", tipEn: "Pick ripe red cherries selectively. Start light irrigation only if soil turns very dry after harvest.", tipKn: "ಕೆಂಪಗೆ ಹಣ್ಣಾದ ಕಾಫಿ ಹಣ್ಣುಗಳನ್ನು ಮಾತ್ರ ಆಯ್ದು ಕೊಯ್ಲು ಮಾಡಿ. ಮಣ್ಣು ತುಂಬಾ ಒಣಗಿದರೆ ಮಾತ್ರ ನೀರು ಕೊಡಿ." },
      pepper: { stageEn: "Peak harvest", stageKn: "ಕರಿಮೆಣಸು ಕೊಯ್ಲು", tipEn: "Harvest spikes when 1–2 berries turn red. Dry cleanly on mats in sunlight for better quality.", tipKn: "ಗೊಂಚಲಿನಲ್ಲಿ 1–2 ಕಾಳುಗಳು ಕೆಂಪಾದಾಗ ಕೊಯ್ಲು ಮಾಡಿ. ಚಾಪೆಯ ಮೇಲೆ ಬಿಸಿಲಿನಲ್ಲಿ ಚೆನ್ನಾಗಿ ಒಣಗಿಸಿ." }
    },
    {
      en: "February", kn: "ಫೆಬ್ರವರಿ", seasonEn: "Late Winter / Spring", seasonKn: "ಚಳಿಗಾಲ ಮುಕ್ತಾಯ / ವಸಂತ",
      paddy: { stageEn: "Summer transplanting", stageKn: "ಬೇಸಿಗೆ ನಾಟಿ", tipEn: "Transplant 20–25 day seedlings at even spacing. Maintain shallow standing water for the first two weeks.", tipKn: "20–25 ದಿನದ ಸಸಿಗಳನ್ನು ಸಮಾನ ಅಂತರದಲ್ಲಿ ನಾಟಿ ಮಾಡಿ. ಮೊದಲ 2 ವಾರ ತೆಳು ನೀರು ನಿಲ್ಲಿಸಿ." },
      wheat: { stageEn: "Flowering & grain fill", stageKn: "ಹೂ ಮತ್ತು ಕಾಳು ಕಟ್ಟುವಿಕೆ", tipEn: "Avoid water stress at flowering and milk stage so grains fill well. Monitor warm afternoons for aphids.", tipKn: "ಹೂ ಬಿಡುವ ಮತ್ತು ಹಾಲು ಹಂತದಲ್ಲಿ ನೀರು ಕೊರತೆ ಆಗದಂತೆ ನೋಡಿ. ಗಿಡಹೇನಿನ ಬಗ್ಗೆ ಗಮನವಿರಲಿ." },
      vegetables: { stageEn: "Summer crop sowing", stageKn: "ಬೇಸಿಗೆ ತರಕಾರಿ ಬಿತ್ತನೆ", tipEn: "Sow okra, bottle gourd, cucumber, and amaranth as temperatures rise. Add compost before transplanting seedlings.", tipKn: "ಬೆಂಡೆ, ಸೋರೆಕಾಯಿ, ಸೌತೆಕಾಯಿ ಮತ್ತು ಸೊಪ್ಪು ಬಿತ್ತನೆಗೆ ಸಿದ್ಧತೆ ಮಾಡಿ. ಸಸಿ ನೆಡುವ ಮೊದಲು ಕಾಂಪೋಸ್ಟ್ ಹಾಕಿ." },
      sugarcane: { stageEn: "Spring planting", stageKn: "ವಸಂತ ಕಬ್ಬು ನಾಟಿ", tipEn: "Complete spring sett planting with adequate moisture in furrows. Use light trash mulch between rows to save water.", tipKn: "ತೇವ ಇರುವ ಸಾಲುಗಳಲ್ಲಿ ಕಬ್ಬು ನಾಟಿ ಮುಗಿಸಿ. ನೀರು ಉಳಿಸಲು ಸಾಲುಗಳ ನಡುವೆ ಕಬ್ಬಿನ ತರಗು ಮುಚ್ಚಿಗೆ ಹಾಕಿ." },
      maize: { stageEn: "Rabi ripening", stageKn: "ಹಿಂಗಾರು ಕಾಳು ಬಲಿಯುವಿಕೆ", tipEn: "Check cobs for maturity and prepare clean drying floors. Keep irrigation light if temperatures rise sharply.", tipKn: "ತೆನೆ ಬಲಿಯುವುದನ್ನು ಗಮನಿಸಿ ಒಣಗಿಸುವ ಅಂಗಳ ಸಿದ್ಧಗೊಳಿಸಿ. ಬಿಸಿಲು ಹೆಚ್ಚಾದರೆ ಹಗುರ ನೀರು ಕೊಡಿ." },
      cotton: { stageEn: "Field clearing", stageKn: "ಜಮೀನು ಸ್ವಚ್ಛತೆ", tipEn: "Remove old cotton stalks early and compost or shred them to break pink bollworm cycles for next season.", tipKn: "ಹಳೆಯ ಹತ್ತಿ ದಂಟುಗಳನ್ನು ತೆರವುಗೊಳಿಸಿ; ಇದರಿಂದ ಮುಂದಿನ ಬೆಳೆಗೆ ಹುಳು ಕಾಟ ಕಡಿಮೆಯಾಗುತ್ತದೆ." },
      fruits: { stageEn: "Fruit set & mulching", stageKn: "ಕಾಯಿ ಕಟ್ಟುವಿಕೆ ಮತ್ತು ಮುಚ್ಚಿಗೆ", tipEn: "Avoid heavy pesticide spraying during peak mango bloom so bees pollinate. Support heavy banana bunches with poles.", tipKn: "ಮಾವಿನ ಹೂವು ಅರಳಿರುವಾಗ ಜೇನುನೊಣಗಳಿಗೆ ತೊಂದರೆ ಆಗದಂತೆ ಸಿಂಪಡಣೆ ತಪ್ಪಿಸಿ. ಬಾಳೆ ಗೊನೆಗೆ ಆಧಾರ ಕೊಡಿ." },
      areca: { stageEn: "Summer watering", stageKn: "ಬೇಸಿಗೆ ನೀರಾವರಿ", tipEn: "Mulch palm basins with dry leaves or coconut husk to save moisture. Watch for mite attack in warm weather.", tipKn: "ತೇವಾಂಶ ಉಳಿಸಲು ಅಡಿಕೆ ಬುಡಕ್ಕೆ ಒಣ ಎಲೆ ಅಥವಾ ಹೊಟ್ಟು ಮುಚ್ಚಿಗೆ ಹಾಕಿ. ನುಸಿ ರೋಗದ ಬಗ್ಗೆ ಗಮನ ಇರಲಿ." },
      coffee: { stageEn: "Robusta harvest", stageKn: "ರೋಬಸ್ಟಾ ಕಾಫಿ ಕೊಯ್ಲು", tipEn: "Complete Robusta picking and clean drying yards. Plan blossom shower timing where sprinklers are used.", tipKn: "ರೋಬಸ್ಟಾ ಕೊಯ್ಲು ಮುಗಿಸಿ. ಸ್ಪ್ರಿಂಕ್ಲರ್ ಇದ್ದರೆ ಹೂ ಬಿಡುವ ನೀರಾವರಿ ಯೋಜಿಸಿ." },
      pepper: { stageEn: "Finish harvest", stageKn: "ಕೊಯ್ಲು ಮುಕ್ತಾಯ", tipEn: "Finish remaining berry harvest and grade dried pepper. Remove weak runners and keep vines tied securely.", tipKn: "ಉಳಿದ ಕರಿಮೆಣಸು ಕೊಯ್ಲು ಮುಗಿಸಿ. ಒಣಗಿದ ಬಳ್ಳಿಗಳನ್ನು ಕತ್ತರಿಸಿ, ಕಾಂಡಕ್ಕೆ ಸರಿಯಾಗಿ ಕಟ್ಟಿ." }
    },
    {
      en: "March", kn: "ಮಾರ್ಚ್", seasonEn: "Spring / Early Summer", seasonKn: "ಬೇಸಿಗೆ ಆರಂಭ",
      paddy: { stageEn: "Weeding & growth", stageKn: "ಕಳೆ ಮತ್ತು ಬೆಳವಣಿಗೆ", tipEn: "Weed summer plots early and apply split nitrogen only on moist soil. Check leaves for stem borer or hoppers.", tipKn: "ಬೇಸಿಗೆ ಭತ್ತದಲ್ಲಿ ಕಳೆ ತೆಗೆಯಿರಿ. ತೇವ ಮಣ್ಣಿನಲ್ಲಿ ಮಾತ್ರ ಮೇಲು ಗೊಬ್ಬರ ಕೊಡಿ." },
      wheat: { stageEn: "Grain ripening", stageKn: "ಕಾಳು ಬಲಿಯುವಿಕೆ", tipEn: "Stop irrigation once grains turn firm and golden. Watch for strong dry winds to avoid lodging.", tipKn: "ಕಾಳು ಗಟ್ಟಿಯಾಗಿ ಚಿನ್ನದ ಬಣ್ಣ ಬಂದಾಗ ನೀರು ನಿಲ್ಲಿಸಿ. ಬಲವಾದ ಗಾಳಿಯಿಂದ ಬೆಳೆ ವಾಲದಂತೆ ಗಮನಿಸಿ." },
      vegetables: { stageEn: "Mulching & heat care", stageKn: "ಮುಚ್ಚಿಗೆ ಮತ್ತು ಬಿಸಿಲು ರಕ್ಷಣೆ", tipEn: "Water early morning or evening to lower heat stress. Mulch tomato and chilli beds to keep roots cool and moist.", tipKn: "ಬೆಳಗ್ಗೆ ಅಥವಾ ಸಂಜೆ ನೀರು ಕೊಡಿ. ಬೇರು ತಂಪಾಗಿಡಲು ಟೊಮೆಟೊ ಮತ್ತು ಮೆಣಸಿನಕಾಯಿ ಮಡಿಗೆ ಮುಚ್ಚಿಗೆ ಹಾಕಿ." },
      sugarcane: { stageEn: "Gap filling & weeding", stageKn: "ಸಸಿ ಭರ್ತಿ ಮತ್ತು ಕಳೆ", tipEn: "Fill gaps in newly planted cane within 30 days. Control early weeds and irrigate regularly as heat builds.", tipKn: "ನಾಟಿ ಮಾಡಿದ 30 ದಿನಗಳಲ್ಲಿ ಖಾಲಿ ಜಾಗಕ್ಕೆ ಹೊಸ ಸಸಿ ನೆಡಿ. ಕಳೆ ತೆಗೆದು ನಿಯಮಿತ ನೀರು ಕೊಡಿ." },
      maize: { stageEn: "Rabi harvest / spring sow", stageKn: "ಹಿಂಗಾರು ಕೊಯ್ಲು / ಬೇಸಿಗೆ ಬಿತ್ತನೆ", tipEn: "Harvest mature Rabi cobs and dry grain well. Where irrigated, sow short-duration spring maize after soil prep.", tipKn: "ಬಲಿತ ಹಿಂಗಾರು ತೆನೆ ಕೊಯ್ಲು ಮಾಡಿ ಚೆನ್ನಾಗಿ ಒಣಗಿಸಿ. ನೀರಿದ್ದರೆ ಅಲ್ಪಾವಧಿ ಬೇಸಿಗೆ ಮೆಕ್ಕೆಜೋಳ ಬಿತ್ತಬಹುದು." },
      cotton: { stageEn: "Summer deep ploughing", stageKn: "ಬೇಸಿಗೆ ಆಳ ಉಳುಮೆ", tipEn: "Deep-plough empty cotton fields in bright sun to expose hidden soil pests and weed seeds naturally.", tipKn: "ಖಾಲಿ ಹತ್ತಿ ಹೊಲವನ್ನು ಬಿಸಿಲಿನಲ್ಲಿ ಆಳವಾಗಿ ಉಳುಮೆ ಮಾಡಿ; ಇದು ಮಣ್ಣಿನ ಕೀಟಗಳನ್ನು ನಿಯಂತ್ರಿಸುತ್ತದೆ." },
      fruits: { stageEn: "Fruit drop watch", stageKn: "ಕಾಯಿ ಉದುರುವಿಕೆ ತಡೆ", tipEn: "Keep steady soil moisture in mango orchards to lower marble-stage fruit drop. Irrigate banana every few days.", tipKn: "ಮಾವಿನ ಸಣ್ಣ ಕಾಯಿ ಉದುರುವುದನ್ನು ತಡೆಯಲು ಮಣ್ಣಿನ ತೇವಾಂಶ ಕಾಪಾಡಿ. ಬಾಳೆಗೆ ನಿಯಮಿತ ನೀರು ಕೊಡಿ." },
      areca: { stageEn: "Heat & moisture care", stageKn: "ಬಿಸಿಲು ಮತ್ತು ತೇವಾಂಶ ರಕ್ಷಣೆ", tipEn: "Water early morning or evening to reduce evaporation. Lime-wash exposed young palm trunks to prevent sunburn.", tipKn: "ಬೆಳಗ್ಗೆ ಅಥವಾ ಸಂಜೆ ನೀರು ಕೊಡಿ. ಸಸಿಗಳ ಕಾಂಡಕ್ಕೆ ಬಿಸಿಲು ತಾಗದಂತೆ ಸುಣ್ಣ ಹಚ್ಚಿ." },
      coffee: { stageEn: "Blossom shower", stageKn: "ಹೂ ಮಳೆ / ಹೂ ಬಿಡುವ ಕಾಲ", tipEn: "After natural or sprinkler blossom shower, avoid heavy spraying during peak bloom so bees can pollinate.", tipKn: "ಹೂ ಮಳೆ ಬಂದಾಗ ಜೇನುನೊಣಗಳಿಗೆ ತೊಂದರೆ ಆಗದಂತೆ ಹೂ ಬಿಡುವ ಸಮಯದಲ್ಲಿ ಸಿಂಪಡಣೆ ತಪ್ಪಿಸಿ." },
      pepper: { stageEn: "Mulching & shade", stageKn: "ಮುಚ್ಚಿಗೆ ಮತ್ತು ನೆರಳು", tipEn: "Protect vine bases from midday sun with dry leaf mulch. Keep young vines watered every few days.", tipKn: "ಬಳ್ಳಿಯ ಬುಡಕ್ಕೆ ಒಣ ಎಲೆ ಮುಚ್ಚಿಗೆ ಹಾಕಿ. ಹೊಸ ಬಳ್ಳಿಗಳಿಗೆ ನಿಯಮಿತವಾಗಿ ನೀರು ಕೊಡಿ." }
    },
    {
      en: "April", kn: "ಏಪ್ರಿಲ್", seasonEn: "Hot Summer", seasonKn: "ಬಿಸಿ ಬೇಸಿಗೆ",
      paddy: { stageEn: "Panicle & harvest prep", stageKn: "ಕೊಯ್ಲು ಸಿದ್ಧತೆ", tipEn: "Protect flowering summer paddy from heat stress. Drain water 10–12 days before harvest for even ripening.", tipKn: "ಹೂ ಬಿಡುವ ಸಮಯದಲ್ಲಿ ನೀರು ಕೊರತೆ ಆಗದಂತೆ ನೋಡಿ. ಕೊಯ್ಲಿಗೆ 10–12 ದಿನ ಮೊದಲು ನೀರು ಬಸಿಯಿರಿ." },
      wheat: { stageEn: "Main harvest & storage", stageKn: "ಮುಖ್ಯ ಕೊಯ್ಲು ಮತ್ತು ಸಂಗ್ರಹ", tipEn: "Harvest and thresh when grain moisture is low. Dry thoroughly in sun and store in clean, pest-free bags or bins.", tipKn: "ಕಾಳು ಒಣಗಿದಾಗ ಕೊಯ್ಲು ಮತ್ತು ಒಕ್ಕಣೆ ಮಾಡಿ. ಬಿಸಿಲಿನಲ್ಲಿ ಒಣಗಿಸಿ ಸ್ವಚ್ಛವಾದ ಚೀಲಗಳಲ್ಲಿ ಸಂಗ್ರಹಿಸಿ." },
      vegetables: { stageEn: "Shade & drip checks", stageKn: "ನೆರಳು ಮತ್ತು ಡ್ರಿಪ್ ತಪಾಸಣೆ", tipEn: "Check drip emitters for blocks in hot weather. Pick tomatoes, beans, and gourds in cool morning hours to stay fresh.", tipKn: "ಡ್ರಿಪ್ ಪೈಪ್‌ಗಳಲ್ಲಿ ತಡೆ ಇದೆಯೇ ಪರಿಶೀಲಿಸಿ. ತರಕಾರಿಗಳನ್ನು ತಂಪಾದ ಬೆಳಗಿನ ಹೊತ್ತಿನಲ್ಲಿ ಕೊಯ್ಲು ಮಾಡಿ." },
      sugarcane: { stageEn: "Irrigation & trash mulch", stageKn: "ನೀರಾವರಿ ಮತ್ತು ಮುಚ್ಚಿಗೆ", tipEn: "Save water with alternate-furrow irrigation and trash mulching. Watch for early shoot borer in young cane.", tipKn: "ನೀರು ಉಳಿಸಲು ತರಗು ಮುಚ್ಚಿಗೆ ಮತ್ತು ಪರ್ಯಾಯ ಸಾಲು ನೀರಾವರಿ ಬಳಸಿ. ಸುಳಿ ಹುಳುವಿನ ಬಗ್ಗೆ ಗಮನ ಇರಲಿ." },
      maize: { stageEn: "Summer growth", stageKn: "ಬೇಸಿಗೆ ಬೆಳವಣಿಗೆ", tipEn: "Keep young summer maize weed-free and irrigate evenly during hot afternoons. Check leaves for pest eggs.", tipKn: "ಬೇಸಿಗೆ ಮೆಕ್ಕೆಜೋಳದಲ್ಲಿ ಕಳೆ ತೆಗೆದು ಸಮಾನವಾಗಿ ನೀರು ಕೊಡಿ. ಎಲೆಗಳ ಮೇಲೆ ಕೀಟದ ಮೊಟ್ಟೆಗಳಿವೆಯೇ ನೋಡಿ." },
      cotton: { stageEn: "Soil test & compost", stageKn: "ಮಣ್ಣು ಪರೀಕ್ಷೆ ಮತ್ತು ಗೊಬ್ಬರ", tipEn: "Test soil pH and nutrients before Kharif. Spread well-rotted farmyard manure and select locally suited seed.", tipKn: "ಮುಂಗಾರಿಗೆ ಮುನ್ನ ಮಣ್ಣು ಪರೀಕ್ಷೆ ಮಾಡಿಸಿ. ಚೆನ್ನಾಗಿ ಕೊಳೆತ ಕೊಟ್ಟಿಗೆ ಗೊಬ್ಬರ ಹಾಕಿ ಉತ್ತಮ ಬೀಜ ಆಯ್ಕೆ ಮಾಡಿ." },
      fruits: { stageEn: "Early mango harvest", stageKn: "ಮೊದಲ ಮಾವು ಕೊಯ್ಲು", tipEn: "Start picking mature early mangoes carefully with stalks attached. Shield banana bunches from hot winds and sun.", tipKn: "ಬಲಿತ ಮಾವಿನ ಕಾಯಿಗಳನ್ನು ತೊಟ್ಟು ಸಹಿತ ಎಚ್ಚರಿಕೆಯಿಂದ ಕೊಯ್ಲು ಮಾಡಿ. ಬಾಳೆ ಗೊನೆಗೆ ಬಿಸಿಲಿನಿಂದ ರಕ್ಷಣೆ ನೀಡಿ." },
      areca: { stageEn: "Summer irrigation peak", stageKn: "ಗರಿಷ್ಠ ಬೇಸಿಗೆ ನೀರಾವರಿ", tipEn: "Check drip lines for blocks. Maintain steady moisture to reduce tender nut dropping.", tipKn: "ಡ್ರಿಪ್ ಪೈಪ್‌ಗಳಲ್ಲಿ ತಡೆ ಇದೆಯೇ ಪರಿಶೀಲಿಸಿ. ಎಳೆಯ ಅಡಿಕೆ ಉದುರುವುದನ್ನು ತಡೆಯಲು ತೇವಾಂಶ ಕಾಪಾಡಿ." },
      coffee: { stageEn: "Backing shower & shade", stageKn: "ಬ್ಯಾಕಿಂಗ್ ಮಳೆ ಮತ್ತು ನೆರಳು", tipEn: "Check fruit set after backing showers. Maintain balanced shade trees before the hot peak ends.", tipKn: "ಬ್ಯಾಕಿಂಗ್ ಮಳೆಯ ನಂತರ ಕಾಯಿ ಕಟ್ಟುವುದನ್ನು ಗಮನಿಸಿ. ನೆರಳು ಮರಗಳನ್ನು ಸಮತೋಲನದಲ್ಲಿ ಇಡಿ." },
      pepper: { stageEn: "Clean channels", stageKn: "ಕಾಲುವೆ ಸ್ವಚ್ಛತೆ", tipEn: "Water young vines if pre-monsoon showers delay. Start collecting compost and lime for monsoon prep.", tipKn: "ಮಳೆ ತಡವಾದರೆ ಹೊಸ ಬಳ್ಳಿಗೆ ನೀರು ಕೊಡಿ. ಮಳೆಗಾಲಕ್ಕೆ ಗೊಬ್ಬರ ಮತ್ತು ಸುಣ್ಣ ಸಂಗ್ರಹಿಸಿ." }
    },
    {
      en: "May", kn: "ಮೇ", seasonEn: "Pre-Monsoon Prep", seasonKn: "ಮುಂಗಾರು ಪೂರ್ವ ಸಿದ್ಧತೆ",
      paddy: { stageEn: "Kharif land prep", stageKn: "ಮುಂಗಾರು ಭೂಮಿ ಸಿದ್ಧತೆ", tipEn: "Plough fields after pre-monsoon showers and repair bunds. Choose disease-tolerant local varieties and check seed quality.", tipKn: "ಮಳೆಯ ನಂತರ ಉಳುಮೆ ಮಾಡಿ ಬದುಗಳನ್ನು ಸರಿಪಡಿಸಿ. ರೋಗ ನಿರೋಧಕ ಸ್ಥಳೀಯ ಬೀಜಗಳನ್ನು ಆಯ್ಕೆ ಮಾಡಿ." },
      wheat: { stageEn: "Storage & soil care", stageKn: "ಸಂಗ್ರಹ ಮತ್ತು ಮಣ್ಣಿನ ಆರೈಕೆ", tipEn: "Check stored wheat for moisture or weevils. Use summer ploughing or grow green manure like dhaincha if rainfall allows.", tipKn: "ಸಂಗ್ರಹಿಸಿದ ಗೋಧಿಯಲ್ಲಿ ತೇವಾಂಶ ಅಥವಾ ಹುಳು ಇದೆಯೇ ಪರಿಶೀಲಿಸಿ. ಹೊಲದಲ್ಲಿ ಹಸಿರೆಲೆ ಗೊಬ್ಬರ ಬೆಳೆಸಬಹುದು." },
      vegetables: { stageEn: "Monsoon bed prep", stageKn: "ಮಳೆಗಾಲದ ಮಡಿ ಸಿದ್ಧತೆ", tipEn: "Build raised beds and drainage channels before rains arrive. Sow monsoon-friendly gourds, okra, and cowpea nurseries.", tipKn: "ಮಳೆಗೆ ಮುನ್ನ ಎತ್ತರದ ಮಡಿ ಮತ್ತು ಬಸಿಕಾಲುವೆ ಮಾಡಿ. ಬೆಂಡೆ, ಬಳ್ಳಿ ತರಕಾರಿ ಮತ್ತು ಅಲಸಂದೆ ಬಿತ್ತನೆಗೆ ಸಿದ್ಧರಾಗಿ." },
      sugarcane: { stageEn: "Earthing-up & manure", stageKn: "ಮಣ್ಣು ಏರಿಸುವಿಕೆ ಮತ್ತು ಗೊಬ್ಬರ", tipEn: "Complete first light earthing-up and apply balanced basal/split nutrition before the monsoon starts.", tipKn: "ಮಳೆಗಾಲ ಆರಂಭವಾಗುವ ಮೊದಲು ಸಾಲುಗಳಿಗೆ ಮಣ್ಣು ಏರಿಸಿ, ಶಿಫಾರಿತ ಗೊಬ್ಬರ ಕೊಡಿ." },
      maize: { stageEn: "Kharif prep & seed choice", stageKn: "ಮುಂಗಾರು ಸಿದ್ಧತೆ", tipEn: "Clear fields, apply farmyard manure, and plan well-drained ridges for Kharif maize sowing with first good rains.", tipKn: "ಹೊಲ ಸ್ವಚ್ಛಗೊಳಿಸಿ ಕೊಟ್ಟಿಗೆ ಗೊಬ್ಬರ ಹಾಕಿ. ಮೊದಲ ಉತ್ತಮ ಮಳೆಗೆ ಮುಂಗಾರು ಮೆಕ್ಕೆಜೋಳ ಬಿತ್ತಲು ಸಿದ್ಧರಾಗಿ." },
      cotton: { stageEn: "Irrigated / early sowing", stageKn: "ಮುಂಗಾರು ಬಿತ್ತನೆ ಸಿದ್ಧತೆ", tipEn: "Where irrigation is assured, prepare ridges and furrows for early sowing. Keep drainage channels open for heavy rain.", tipKn: "ನೀರಾವರಿ ಇದ್ದರೆ ಮುಂಚಿತ ಹತ್ತಿ ಬಿತ್ತನೆಗೆ ಸಾಲು ಸಿದ್ಧಪಡಿಸಿ. ಮಳೆ ನೀರು ಹರಿಯಲು ಕಾಲುವೆ ತೆರೆದಿಡಿ." },
      fruits: { stageEn: "Mango harvest peak", stageKn: "ಮಾವು ಕೊಯ್ಲು ಮತ್ತು ಬಾಳೆ ಆರೈಕೆ", tipEn: "Harvest mature mangoes in cool hours and avoid bruising. Clean orchard floors and clear drains before rains begin.", tipKn: "ತಂಪಾದ ಹೊತ್ತಿನಲ್ಲಿ ಬಲಿತ ಮಾವು ಕೊಯ್ಲು ಮಾಡಿ. ಮಳೆಗೆ ಮುನ್ನ ತೋಟ ಸ್ವಚ್ಛಗೊಳಿಸಿ ಬಸಿಕಾಲುವೆ ತೆರೆಯಿರಿ." },
      areca: { stageEn: "Drainage & Bordeaux prep", stageKn: "ಬಸಿಕಾಲುವೆ ಮತ್ತು ಬೋರ್ಡೋ ಸಿದ್ಧತೆ", tipEn: "Clean garden drainage trenches before heavy rains. Plan preventive protection against koleroga (fruit rot).", tipKn: "ಭಾರೀ ಮಳೆಗೆ ಮುನ್ನ ತೋಟದ ಬಸಿಕಾಲುವೆಗಳನ್ನು ಸ್ವಚ್ಛಗೊಳಿಸಿ. ಕೊಳೆ ರೋಗ ತಡೆಗೆ ಸಿದ್ಧತೆ ಮಾಡಿ." },
      coffee: { stageEn: "Pit prep & pruning", stageKn: "ಗುಂಡಿ ತಯಾರಿ ಮತ್ತು ಕಸಿ", tipEn: "Apply lime if soil is acidic based on soil test. Prepare pits for gap-filling before June rains.", tipKn: "ಮಣ್ಣು ಪರೀಕ್ಷೆಯ ಆಧಾರದ ಮೇಲೆ ಸುಣ್ಣ ಹಾಕಿ. ಜೂನ್ ಮಳೆಗೆ ಮುನ್ನ ಸಸಿ ನೆಡಲು ಗುಂಡಿ ತೋಡಿ." },
      pepper: { stageEn: "New vine prep", stageKn: "ಹೊಸ ಬಳ್ಳಿ ಸಿದ್ಧತೆ", tipEn: "Apply compost around base before rains. Tie standards and prepare healthy cuttings for June planting.", tipKn: "ಮಳೆಗೆ ಮುನ್ನ ಬುಡಕ್ಕೆ ಕಾಂಪೋಸ್ಟ್ ಹಾಕಿ. ಜೂನ್ ನಾಟಿಗೆ ಆರೋಗ್ಯಕರ ಬಳ್ಳಿ ಕಡ್ಡಿಗಳನ್ನು ಸಿದ್ಧಪಡಿಸಿ." }
    },
    {
      en: "June", kn: "ಜೂನ್", seasonEn: "Southwest Monsoon", seasonKn: "ನೈಋತ್ಯ ಮುಂಗಾರು",
      paddy: { stageEn: "Nursery sowing", stageKn: "ಮುಂಗಾರು ನರ್ಸರಿ ಬಿತ್ತನೆ", tipEn: "Sow Kharif paddy nursery after good rain. Keep bunds strong and level fields for even water depth.", tipKn: "ಉತ್ತಮ ಮಳೆ ಬಂದ ನಂತರ ಮುಂಗಾರು ನರ್ಸರಿ ಬಿತ್ತನೆ ಮಾಡಿ. ನೀರು ಸಮಾನವಾಗಿ ನಿಲ್ಲಲು ಜಮೀನು ಸಮತಟ್ಟು ಮಾಡಿ." },
      wheat: { stageEn: "Green manure / Kharif rotation", stageKn: "ಹಸಿರೆಲೆ / ಮುಂಗಾರು ಬೆಳೆ", tipEn: "Grow Kharif pulses, soybean, paddy, or green manure on wheat fields to rebuild soil organic matter and nitrogen.", tipKn: "ಗೋಧಿ ಹೊಲದಲ್ಲಿ ದ್ವಿದಳ ಧಾನ್ಯ, ಸೋಯಾಬೀನ್ ಅಥವಾ ಹಸಿರೆಲೆ ಬೆಳೆ ಬೆಳೆಸಿ ಮಣ್ಣಿನ ಫಲವತ್ತತೆ ಹೆಚ್ಚಿಸಿ." },
      vegetables: { stageEn: "Drainage & raised beds", stageKn: "ಬಸಿಕಾಲುವೆ ಮತ್ತು ಮಡಿ", tipEn: "Transplant monsoon vegetables on raised beds so roots do not sit in water. Stake vines early before strong winds.", tipKn: "ಬೇರಿನ ಬಳಿ ನೀರು ನಿಲ್ಲದಂತೆ ಎತ್ತರದ ಮಡಿಗಳಲ್ಲಿ ಸಸಿ ನೆಡಿ. ಬಳ್ಳಿಗಳಿಗೆ ಬೇಗನೆ ಆಧಾರ ಕಡ್ಡಿ ಹಾಕಿ." },
      sugarcane: { stageEn: "Monsoon drainage", stageKn: "ಮಳೆಗಾಲದ ಬಸಿಕಾಲುವೆ", tipEn: "Keep drainage channels clear so rain never stagnates in cane rows. Watch for early weeds after first showers.", tipKn: "ಸಾಲುಗಳಲ್ಲಿ ಮಳೆ ನೀರು ನಿಲ್ಲದಂತೆ ಬಸಿಕಾಲುವೆ ತೆರೆದಿಡಿ. ಮೊದಲ ಮಳೆಯ ನಂತರ ಕಳೆಗಳನ್ನು ನಿಯಂತ್ರಿಸಿ." },
      maize: { stageEn: "Kharif sowing", stageKn: "ಮುಂಗಾರು ಬಿತ್ತನೆ", tipEn: "Sow maize on ridges at recommended spacing once soil has good moisture. Avoid sowing into waterlogged patches.", tipKn: "ಮಣ್ಣಿನಲ್ಲಿ ಉತ್ತಮ ತೇವ ಬಂದ ಮೇಲೆ ಸಾಲುಗಳ ಮೇಲೆ ಮೆಕ್ಕೆಜೋಳ ಬಿತ್ತಿ. ನೀರು ನಿಲ್ಲುವ ಜಾಗದಲ್ಲಿ ಬಿತ್ತಬೇಡಿ." },
      cotton: { stageEn: "Kharif cotton sowing", stageKn: "ಮುಂಗಾರು ಹತ್ತಿ ಬಿತ್ತನೆ", tipEn: "Sow treated quality seeds after sufficient monsoon rain. Keep row spacing even for easy weeding and airflow.", tipKn: "ಸಾಕಷ್ಟು ಮಳೆ ಬಂದ ನಂತರ ಉತ್ತಮ ಬೀಜ ಬಿತ್ತಿ. ಕಳೆ ತೆಗೆಯಲು ಮತ್ತು ಗಾಳಿ ಆಡಲು ಸಮಾನ ಅಂತರ ಇಡಿ." },
      fruits: { stageEn: "Planting & drainage", stageKn: "ಸಸಿ ನೆಡುವುದು ಮತ್ತು ಬಸಿಕಾಲುವೆ", tipEn: "Good month to plant new mango grafts and banana suckers in well-drained pits. Finish harvesting late mangoes.", tipKn: "ಹೊಸ ಮಾವಿನ ಕಸಿ ಮತ್ತು ಬಾಳೆ ಸಸಿ ನೆಡಲು ಉತ್ತಮ ತಿಂಗಳು. ನೀರು ನಿಲ್ಲದಂತೆ ಕಾಲುವೆ ಸ್ವಚ್ಛವಾಗಿಡಿ." },
      areca: { stageEn: "Fruit rot (Koleroga) watch", stageKn: "ಕೊಳೆ ರೋಗ ಎಚ್ಚರಿಕೆ", tipEn: "Watch closely during continuous rain. Ensure zero waterlogging and spray Bordeaux mixture on clear-day breaks.", tipKn: "ನಿರಂತರ ಮಳೆಯಲ್ಲಿ ಕೊಳೆ ರೋಗದ ಬಗ್ಗೆ ಎಚ್ಚರಿಕೆ ವಹಿಸಿ. ಮಳೆ ಬಿಡುವಾಗ ಬೋರ್ಡೋ ದ್ರಾವಣ ಸಿಂಪಡಿಸಿ." },
      coffee: { stageEn: "Gap filling & shade", stageKn: "ಸಸಿ ನೆಡುವುದು ಮತ್ತು ನೆರಳು", tipEn: "Plant new coffee seedlings and shade saplings with the onset of monsoon. Keep drainage outlets open.", tipKn: "ಮಳೆಗಾಲ ಆರಂಭದಲ್ಲಿ ಹೊಸ ಕಾಫಿ ಮತ್ತು ನೆರಳು ಸಸಿ ನೆಡಿ. ನೀರು ಹರಿಯಲು ಕಾಲುವೆ ತೆರೆದಿಡಿ." },
      pepper: { stageEn: "Monsoon planting", stageKn: "ಕರಿಮೆಣಸು ನಾಟಿ", tipEn: "Best month to plant rooted pepper cuttings against support trees. Avoid water standing at the root zone.", tipKn: "ಆಧಾರ ಮರಗಳ ಬುಡಕ್ಕೆ ಕರಿಮೆಣಸು ಸಸಿ ನೆಡಲು ಉತ್ತಮ ತಿಂಗಳು. ಬುಡದಲ್ಲಿ ನೀರು ನಿಲ್ಲದಂತೆ ನೋಡಿ." }
    },
    {
      en: "July", kn: "ಜುಲೈ", seasonEn: "Heavy Monsoon", seasonKn: "ಭಾರೀ ಮಳೆಗಾಲ",
      paddy: { stageEn: "Kharif transplanting", stageKn: "ಮುಂಗಾರು ನಾಟಿ", tipEn: "Transplant 20–25 day seedlings at uniform spacing. Keep standing water shallow so seedlings establish quickly.", tipKn: "20–25 ದಿನದ ಸಸಿಗಳನ್ನು ಸಮಾನ ಅಂತರದಲ್ಲಿ ನಾಟಿ ಮಾಡಿ. ನಾಟಿ ನಂತರ ಹೆಚ್ಚು ಆಳವಾದ ನೀರು ನಿಲ್ಲಿಸಬೇಡಿ." },
      wheat: { stageEn: "Rest / Kharif crop care", stageKn: "ಮುಂಗಾರು ಬೆಳೆ ಆರೈಕೆ", tipEn: "Care for your rotating Kharif crop and keep bunds intact so rainwater recharges soil safely.", tipKn: "ಪರ್ಯಾಯ ಮುಂಗಾರು ಬೆಳೆಯನ್ನು ಆರೈಕೆ ಮಾಡಿ ಮತ್ತು ಮಳೆ ನೀರು ಸಂರಕ್ಷಿಸಲು ಬದುಗಳನ್ನು ಕಾಪಾಡಿ." },
      vegetables: { stageEn: "Fungal disease watch", stageKn: "ಶಿಲೀಂಧ್ರ ರೋಗ ಎಚ್ಚರಿಕೆ", tipEn: "Remove yellowing lower leaves to improve airflow in damp weather. Clear water from alleys after heavy rain.", tipKn: "ತೇವ ಹವೆಯಲ್ಲಿ ಗಾಳಿ ಆಡಲು ಹಳದಿ ಎಲೆಗಳನ್ನು ತೆಗೆಯಿರಿ. ಮಳೆ ನಿಂತ ನಂತರ ಮಡಿಗಳ ನಡುವಿನ ನೀರು ಬಸಿಯಿರಿ." },
      sugarcane: { stageEn: "Final earthing-up", stageKn: "ಕೊನೆಯ ಮಣ್ಣು ಏರಿಸುವಿಕೆ", tipEn: "Firmly earth up tall cane rows before heavy winds peak. Apply final split dose of fertilizer on moist soil.", tipKn: "ಭಾರೀ ಗಾಳಿಗೆ ಮುನ್ನ ಕಬ್ಬಿನ ಸಾಲುಗಳಿಗೆ ಗಟ್ಟಿಯಾಗಿ ಮಣ್ಣು ಏರಿಸಿ. ತೇವ ಮಣ್ಣಿನಲ್ಲಿ ಕೊನೆಯ ಗೊಬ್ಬರ ಕೊಡಿ." },
      maize: { stageEn: "Weeding & pest watch", stageKn: "ಕಳೆ ಮತ್ತು ಕೀಟ ತಪಾಸಣೆ", tipEn: "Remove weeds early in the first 30 days. Inspect young whorls closely for fall armyworm and keep drains open.", tipKn: "ಮೊದಲ 30 ದಿನಗಳಲ್ಲಿ ಕಳೆ ತೆಗೆಯಿರಿ. ಸುಳಿ ಹುಳುವಿನ ಬಗ್ಗೆ ಎಳೆಯ ಗಿಡಗಳನ್ನು ಪರೀಕ್ಷಿಸಿ." },
      cotton: { stageEn: "Thinning & interculture", stageKn: "ಸಸಿ ತೆಳು ಮಾಡುವುದು ಮತ್ತು ಕಳೆ", tipEn: "Thin crowded plants to ideal spacing and weed gently. Watch young leaves for aphids, jassids, or whitefly.", tipKn: "ದಟ್ಟವಾದ ಗಿಡಗಳನ್ನು ತೆಳು ಮಾಡಿ ಸಮಾನ ಅಂತರ ಇಡಿ. ರಸ ಹೀರುವ ಕೀಟಗಳ ಬಗ್ಗೆ ಎಲೆಗಳನ್ನು ಗಮನಿಸಿ." },
      fruits: { stageEn: "Prune & support", stageKn: "ಕೊಂಬೆ ಕತ್ತರಿಸುವಿಕೆ ಮತ್ತು ಆಧಾರ", tipEn: "Lightly prune dead mango branches after harvest to let sunlight inside. Stake banana stems firmly against wind.", tipKn: "ಕೊಯ್ಲು ಮುಗಿದ ಮಾವಿನ ಒಣ ಕೊಂಬೆಗಳನ್ನು ತೆಗೆಯಿರಿ. ಗಾಳಿಗೆ ಬೀಳದಂತೆ ಬಾಳೆ ಗಿಡಕ್ಕೆ ಆಧಾರ ಕೊಡಿ." },
      areca: { stageEn: "Monsoon protection", stageKn: "ಮಳೆಗಾಲದ ರಕ್ಷಣೆ", tipEn: "Inspect fallen nuts daily for fruit rot. Keep drainage channels open so roots can breathe.", tipKn: "ಉದುರಿದ ಅಡಿಕೆಗಳಲ್ಲಿ ಕೊಳೆ ರೋಗ ಇದೆಯೇ ಪ್ರತಿದಿನ ನೋಡಿ. ಬೇರುಗಳಿಗೆ ಗಾಳಿ ಸಿಗಲು ಬಸಿಕಾಲುವೆ ತೆರೆದಿಡಿ." },
      coffee: { stageEn: "Drainage & wet rot check", stageKn: "ಬಸಿಕಾಲುವೆ ಮತ್ತು ರೋಗ ತಪಾಸಣೆ", tipEn: "Clear fallen leaves blocking drains. Check bushes for black rot in shady, damp corners.", tipKn: "ಕಾಲುವೆಗಳಲ್ಲಿ ಅಡ್ಡ ಇರುವ ಎಲೆಗಳನ್ನು ತೆರೆಯಿರಿ. ನೆರಳಿನ ಜಾಗದಲ್ಲಿ ಕಪ್ಪು ಕೊಳೆ ರೋಗ ಪರೀಕ್ಷಿಸಿ." },
      pepper: { stageEn: "Quick wilt watch", stageKn: "ಶೀಘ್ರ ಸೊರಗು ರೋಗ ಎಚ್ಚರಿಕೆ", tipEn: "Tie new shoots loosely to support trees. Clear excess shade and watch for yellowing leaves or quick wilt.", tipKn: "ಹೊಸ ಚಿಗುರುಗಳನ್ನು ಮರಕ್ಕೆ ಮೃದುವಾಗಿ ಕಟ್ಟಿ. ಎಲೆ ಹಳದಿಯಾಗುವುದನ್ನು ಮತ್ತು ಸೊರಗು ರೋಗವನ್ನು ಗಮನಿಸಿ." }
    },
    {
      en: "August", kn: "ಆಗಸ್ಟ್", seasonEn: "Peak Monsoon", seasonKn: "ಮುಂಗಾರು ಮಳೆ",
      paddy: { stageEn: "Weeding & top dressing", stageKn: "ಕಳೆ ಮತ್ತು ಮೇಲು ಗೊಬ್ಬರ", tipEn: "Remove weeds 20–30 days after transplanting. Apply split fertilizer when water level is shallow.", tipKn: "ನಾಟಿಯ 20–30 ದಿನಗಳಲ್ಲಿ ಕಳೆ ತೆಗೆಯಿರಿ. ನೀರು ಕಡಿಮೆ ಇರುವಾಗ ಮೇಲು ಗೊಬ್ಬರ ಕೊಡಿ." },
      wheat: { stageEn: "Plough green manure", stageKn: "ಹಸಿರೆಲೆ ಗೊಬ್ಬರ ಉಳುಮೆ", tipEn: "Incorporate green manure crops into the soil before flowering so nutrients release well before autumn sowing.", tipKn: "ಹಿಂಗಾರು ಬಿತ್ತನೆಗೆ ಮುನ್ನ ಹಸಿರೆಲೆ ಬೆಳೆಯನ್ನು ಮಣ್ಣಿಗೆ ಸೇರಿಸಿ ಉಳುಮೆ ಮಾಡಿ." },
      vegetables: { stageEn: "Mid-season & blight watch", stageKn: "ರೋಗ ತಪಾಸಣೆ", tipEn: "Check tomato and chilli leaves regularly for blight spots in humid weather. Plan nurseries for autumn vegetables.", tipKn: "ಆರ್ದ್ರ ಹವೆಯಲ್ಲಿ ಟೊಮೆಟೊ, ಮೆಣಸಿನಕಾಯಿ ಎಲೆಗಳಲ್ಲಿ ಕಪ್ಪು ಚುಕ್ಕೆ ಇದೆಯೇ ನೋಡಿ. ಹಿಂಗಾರು ತರಕಾರಿ ನರ್ಸರಿ ಯೋಜಿಸಿ." },
      sugarcane: { stageEn: "Drainage & borer check", stageKn: "ಬಸಿಕಾಲುವೆ ಮತ್ತು ಕೀಟ", tipEn: "Remove stagnant water after heavy rain and strip dry lower leaves if needed to improve airflow between rows.", tipKn: "ಭಾರೀ ಮಳೆ ನಂತರ ನೀರು ನಿಲ್ಲದಂತೆ ನೋಡಿ. ಗಾಳಿ ಆಡಲು ಒಣಗಿದ ಕೆಳಗಿನ ಎಲೆಗಳನ್ನು ತೆಗೆಯಿರಿ." },
      maize: { stageEn: "Knee-high nutrition", stageKn: "ಮೊಣಕಾಲು ಎತ್ತರದ ಆರೈಕೆ", tipEn: "Apply top-dress nitrogen when soil is moist at knee-high stage. Ensure ridges stay firm and drained.", tipKn: "ಮೊಣಕಾಲು ಎತ್ತರದ ಹಂತದಲ್ಲಿ ತೇವ ಮಣ್ಣಿನಲ್ಲಿ ಮೇಲು ಗೊಬ್ಬರ ಕೊಡಿ. ಬದುಗಳು ಗಟ್ಟಿಯಾಗಿರಲಿ." },
      cotton: { stageEn: "Squaring & flowering", stageKn: "ಮೊಗ್ಗು ಮತ್ತು ಹೂ ಬಿಡುವಿಕೆ", tipEn: "Watch flower buds and squares closely for bollworms. Use pheromone traps to monitor pest counts early.", tipKn: "ಮೊಗ್ಗು ಮತ್ತು ಹೂಗಳಲ್ಲಿ ಕಾಯಿಕೊರೆಯುವ ಹುಳು ಗಮನಿಸಿ. ಕೀಟ ಪತ್ತೆಗೆ ಮೋಹಕ ಬಲೆ ಬಳಸಬಹುದು." },
      fruits: { stageEn: "Weed & canopy care", stageKn: "ಕಳೆ ಮತ್ತು ಗಿಡದ ಆರೈಕೆ", tipEn: "Weed gently around young fruit saplings and keep basins drained. Watch banana leaves for sigatoka leaf spot.", tipKn: "ಹೊಸ ಹಣ್ಣಿನ ಗಿಡಗಳ ಬುಡದ ಕಳೆ ತೆಗೆಯಿರಿ. ಬಾಳೆ ಎಲೆಗಳಲ್ಲಿ ಚುಕ್ಕೆ ರೋಗವಿದೆಯೇ ಗಮನಿಸಿ." },
      areca: { stageEn: "Drainage & spray break", stageKn: "ಬಸಿಕಾಲುವೆ ಮತ್ತು ಸಿಂಪಡಣೆ", tipEn: "Repeat preventive koleroga protection if monsoon breaks allow dry hours. Weed lightly without harming roots.", tipKn: "ಮಳೆ ಬಿಡುವಿರುವ ಸಮಯದಲ್ಲಿ ಕೊಳೆ ರೋಗ ತಡೆ ಮುಂದುವರಿಸಿ. ಬೇರಿಗೆ ಹಾನಿಯಾಗದಂತೆ ಹಗುರವಾಗಿ ಕಳೆ ತೆಗೆಯಿರಿ." },
      coffee: { stageEn: "Weeding & shade regulation", stageKn: "ಕಳೆ ಮತ್ತು ನೆರಳು ನಿಯಂತ್ರಣ", tipEn: "Clear heavy weeds gently and regulate dense shade branches to improve airflow.", tipKn: "ದಟ್ಟ ಕಳೆಗಳನ್ನು ಮೃದುವಾಗಿ ತೆಗೆಯಿರಿ. ಗಾಳಿ ಆಡಲು ದಟ್ಟವಾದ ನೆರಳು ಕೊಂಬೆಗಳನ್ನು ಸರಿಪಡಿಸಿ." },
      pepper: { stageEn: "Tying & drainage", stageKn: "ಬಳ್ಳಿ ಕಟ್ಟುವುದು", tipEn: "Keep growing vines tied upward. Avoid disturbing wet roots and remove infected fallen leaves.", tipKn: "ಬೆಳೆಯುವ ಬಳ್ಳಿಗಳನ್ನು ಮೇಲಕ್ಕೆ ಕಟ್ಟಿ. ತೇವ ಬೇರುಗಳಿಗೆ ತೊಂದರೆ ಕೊಡಬೇಡಿ, ರೋಗಗ್ರಸ್ತ ಎಲೆಗಳನ್ನು ತೆಗೆಯಿರಿ." }
    },
    {
      en: "September", kn: "ಸೆಪ್ಟೆಂಬರ್", seasonEn: "Late Monsoon", seasonKn: "ಹಿಂಗಾರು ಆರಂಭ",
      paddy: { stageEn: "Tillering & pest check", stageKn: "ಕವಲು ಮತ್ತು ಕೀಟ ತಪಾಸಣೆ", tipEn: "Inspect leaves for stem borer, leaf folder, or brown plant hopper. Maintain shallow water rather than deep flooding.", tipKn: "ಕಾಂಡ ಕೊರೆಯುವ ಹುಳು, ಎಲೆ ಸುರುಳಿ ಹುಳು ಅಥವಾ ಜಿಗಿ ಹುಳು ಇದೆಯೇ ನೋಡಿ. ತೆಳು ನೀರು ಸಾಕು." },
      wheat: { stageEn: "Seed & land planning", stageKn: "ಬೀಜ ಮತ್ತು ಭೂಮಿ ಯೋಜನೆ", tipEn: "Finish harvesting early Kharif crops on time and pick rust-tolerant wheat varieties suited to your district.", tipKn: "ಮುಂಗಾರು ಬೆಳೆಯನ್ನು ಸಮಯಕ್ಕೆ ಕೊಯ್ಲು ಮಾಡಿ, ನಿಮ್ಮ ಜಿಲ್ಲೆಗೆ ಸೂಕ್ತವಾದ ತುಕ್ಕು ನಿರೋಧಕ ಗೋಧಿ ಬೀಜ ಆರಿಸಿ." },
      vegetables: { stageEn: "Autumn sowing prep", stageKn: "ಹಿಂಗಾರು ತರಕಾರಿ ಸಿದ್ಧತೆ", tipEn: "Prepare nurseries for tomato, onion, cabbage, cauliflower, and leafy greens. Mix compost into well-drained beds.", tipKn: "ಟೊಮೆಟೊ, ಈರುಳ್ಳಿ, ಕೋಸು ಮತ್ತು ಸೊಪ್ಪು ನರ್ಸರಿ ಸಿದ್ಧಪಡಿಸಿ. ಮಡಿಗಳಿಗೆ ಕಾಂಪೋಸ್ಟ್ ಸೇರಿಸಿ." },
      sugarcane: { stageEn: "Propping & tying", stageKn: "ಕಬ್ಬು ಕಟ್ಟುವುದು", tipEn: "Tie tall stalks together (propping) to prevent lodging during late monsoon storms and keep rows well supported.", tipKn: "ಮಳೆಗಾಳಿಗೆ ಕಬ್ಬು ಬೀಳದಂತೆ ಎತ್ತರದ ಕಬ್ಬುಗಳನ್ನು ಒಟ್ಟಿಗೆ ಕಟ್ಟಿ ಆಧಾರ ಕೊಡಿ." },
      maize: { stageEn: "Tasseling & cob fill", stageKn: "ಹೂ ಮತ್ತು ತೆನೆ ಕಟ್ಟುವಿಕೆ", tipEn: "Avoid moisture stress if late rains pause during flowering. Watch cobs for birds and earworm damage.", tipKn: "ಹೂ ಬಿಡುವ ಸಮಯದಲ್ಲಿ ಮಳೆ ನಿಂತರೆ ನೀರು ಕೊರತೆ ಆಗದಂತೆ ನೋಡಿ. ತೆನೆಗಳನ್ನು ಪಕ್ಷಿ ಮತ್ತು ಹುಳುಗಳಿಂದ ಕಾಪಾಡಿ." },
      cotton: { stageEn: "Boll development", stageKn: "ಕಾಯಿ ಬೆಳವಣಿಗೆ", tipEn: "Ensure good drainage and nutrition during boll formation. Continue scouting traps for bollworm and sucking pests.", tipKn: "ಕಾಯಿ ಬೆಳೆಯುವ ಹಂತದಲ್ಲಿ ನೀರು ಬಸಿಯುವಂತೆ ನೋಡಿ. ಹುಳುಗಳ ಬಗ್ಗೆ ಮೋಹಕ ಬಲೆಗಳನ್ನು ಪರಿಶೀಲಿಸುತ್ತಿರಿ." },
      fruits: { stageEn: "Post-monsoon nutrition", stageKn: "ಮಳೆಗಾಲದ ನಂತರದ ಗೊಬ್ಬರ", tipEn: "Apply compost or recommended balanced manure around mango and banana basins while soil still holds moisture.", tipKn: "ಮಣ್ಣಿನಲ್ಲಿ ತೇವ ಇರುವಾಗಲೇ ಮಾವು ಮತ್ತು ಬಾಳೆ ಬುಡಕ್ಕೆ ಕಾಂಪೋಸ್ಟ್ ಮತ್ತು ಶಿಫಾರಿತ ಗೊಬ್ಬರ ಕೊಡಿ." },
      areca: { stageEn: "Manure & nutrition", stageKn: "ಗೊಬ್ಬರ ಮತ್ತು ಪೋಷಣೆ", tipEn: "Apply compost or recommended NPK around the basin ring after heavy rains ease. Cover with light soil.", tipKn: "ಭಾರೀ ಮಳೆ ಕಡಿಮೆಯಾದ ಮೇಲೆ ಅಡಿಕೆ ಬುಡಕ್ಕೆ ಕಾಂಪೋಸ್ಟ್ ಮತ್ತು ಶಿಫಾರಿತ ಗೊಬ್ಬರ ಹಾಕಿ ಮಣ್ಣು ಮುಚ್ಚಿ." },
      coffee: { stageEn: "Post-monsoon nutrition", stageKn: "ಮಳೆಗಾಲದ ನಂತರದ ಗೊಬ್ಬರ", tipEn: "Apply second round of nutrition when soil is moist. Start planning post-monsoon shade work.", tipKn: "ಮಣ್ಣಿನಲ್ಲಿ ತೇವ ಇರುವಾಗಲೇ ಎರಡನೇ ಸುತ್ತಿನ ಗೊಬ್ಬರ ಕೊಡಿ." },
      pepper: { stageEn: "Spike development", stageKn: "ಗೊಂಚಲು ಬೆಳವಣಿಗೆ", tipEn: "Apply organic manure or potash-rich feed around the drip zone. Watch for pollu beetle on berries.", tipKn: "ಬಳ್ಳಿಯ ಬುಡಕ್ಕೆ ಸಾವಯವ ಗೊಬ್ಬರ ಕೊಡಿ. ಕಾಳುಗಳಲ್ಲಿ ಪೊಳ್ಳು ಹುಳುವಿನ ಬಗ್ಗೆ ಗಮನವಿರಲಿ." }
    },
    {
      en: "October", kn: "ಅಕ್ಟೋಬರ್", seasonEn: "Post-Monsoon / Autumn", seasonKn: "ಹಿಂಗಾರು ಮಳೆ",
      paddy: { stageEn: "Flowering stage", stageKn: "ಹೂ ಬಿಡುವ ಹಂತ", tipEn: "Avoid moisture stress during flowering and grain filling. Monitor for neck blast after cool, humid nights.", tipKn: "ಹೂ ಬಿಡುವ ಮತ್ತು ಕಾಳು ಕಟ್ಟುವ ಸಮಯದಲ್ಲಿ ನೀರು ಕೊರತೆ ಆಗದಂತೆ ನೋಡಿ. ಬೆಂಕಿ ರೋಗದ ಬಗ್ಗೆ ಎಚ್ಚರಿಕೆ ಇರಲಿ." },
      wheat: { stageEn: "Rabi land prep", stageKn: "ಹಿಂಗಾರು ಭೂಮಿ ಸಿದ್ಧತೆ", tipEn: "Conserve remaining soil moisture with light harrowing. Level fields and apply basal manure before sowing.", tipKn: "ಮಣ್ಣಿನ ತೇವಾಂಶ ಉಳಿಸಲು ಹಗುರ ಉಳುಮೆ ಮಾಡಿ. ಬಿತ್ತನೆಗೆ ಮುನ್ನ ಜಮೀನು ಸಮತಟ್ಟು ಮಾಡಿ ಗೊಬ್ಬರ ಹಾಕಿ." },
      vegetables: { stageEn: "Winter transplanting", stageKn: "ಚಳಿಗಾಲದ ಸಸಿ ನಾಟಿ", tipEn: "Transplant cool-season seedlings like cabbage, carrot, onion, and tomato. Use clean mulch to save soil moisture.", tipKn: "ಕೋಸು, ಕ್ಯಾರೆಟ್, ಈರುಳ್ಳಿ ಮತ್ತು ಟೊಮೆಟೊ ಸಸಿಗಳನ್ನು ನಾಟಿ ಮಾಡಿ. ತೇವ ಉಳಿಸಲು ಮುಚ್ಚಿಗೆ ಹಾಕಿ." },
      sugarcane: { stageEn: "Autumn planting / mature check", stageKn: "ಶರತ್ಕಾಲ ನಾಟಿ / ಬಲಿಯುವಿಕೆ", tipEn: "Good window for autumn cane planting in suitable regions. In standing crops, stop heavy nitrogen so sugar builds.", tipKn: "ಸೂಕ್ತ ಪ್ರದೇಶಗಳಲ್ಲಿ ಹೊಸ ಕಬ್ಬು ನಾಟಿ ಮಾಡಬಹುದು. ಕೊಯ್ಲಿಗೆ ಬರುತ್ತಿರುವ ಕಬ್ಬಿಗೆ ಹೆಚ್ಚು ಸಾರಜನಕ ನಿಲ್ಲಿಸಿ." },
      maize: { stageEn: "Kharif harvest", stageKn: "ಮುಂಗಾರು ಕೊಯ್ಲು", tipEn: "Harvest Kharif cobs when husks dry and grains turn hard. Sun-dry well before storing to stop fungus.", tipKn: "ಸಿಪ್ಪೆ ಒಣಗಿ ಕಾಳು ಗಟ್ಟಿಯಾದಾಗ ಕೊಯ್ಲು ಮಾಡಿ. ಬೂಷ್ಟಾಗದಂತೆ ಬಿಸಿಲಿನಲ್ಲಿ ಚೆನ್ನಾಗಿ ಒಣಗಿಸಿ." },
      cotton: { stageEn: "Early boll opening", stageKn: "ಕಾಯಿ ಒಡೆಯುವಿಕೆ", tipEn: "Pick fully opened bolls cleanly during dry mornings. Keep clean cotton separate from stained bolls.", tipKn: "ಪೂರ್ಣ ಅರಳಿದ ಹತ್ತಿ ಕಾಯಿಗಳನ್ನು ಒಣ ಬೆಳಗಿನಲ್ಲಿ ಬಿಡಿಸಿ. ಶುದ್ಧ ಹತ್ತಿಯನ್ನು ಬೇರೆ ಸಂಗ್ರಹಿಸಿ." },
      fruits: { stageEn: "Banana bunch care", stageKn: "ಬಾಳೆ ಗೊನೆ ಆರೈಕೆ", tipEn: "Cover developing banana bunches if sun is strong and remove dry leaves cleanly. Avoid extra irrigation in mature mango.", tipKn: "ಬಿಸಿಲು ಹೆಚ್ಚಿದ್ದರೆ ಬಾಳೆ ಗೊನೆಗೆ ರಕ್ಷಣೆ ಕೊಡಿ. ಬಲಿತ ಮಾವಿನ ಮರಗಳಿಗೆ ಈ ತಿಂಗಳು ಹೆಚ್ಚು ನೀರು ಬೇಡ." },
      areca: { stageEn: "Early harvest & mulching", stageKn: "ಮೊದಲ ಕೊಯ್ಲು ಮತ್ತು ಮುಚ್ಚಿಗೆ", tipEn: "Keep basins weed-free and begin harvesting early mature bunches. Start planning dry-season drip checks.", tipKn: "ತೋಟ ಸ್ವಚ್ಛವಾಗಿಡಿ, ಬಲಿತ ಗೊನೆ ಕೊಯ್ಲು ಆರಂಭಿಸಿ. ಬೇಸಿಗೆ ಡ್ರಿಪ್ ವ್ಯವಸ್ಥೆ ಪರಿಶೀಲಿಸಲು ಸಿದ್ಧರಾಗಿ." },
      coffee: { stageEn: "Berry ripening", stageKn: "ಕಾಫಿ ಕಾಯಿ ಬಲಿಯುವಿಕೆ", tipEn: "Keep estate paths clean for harvest. Check shade lightly so sunlight reaches ripening berries evenly.", tipKn: "ಕೊಯ್ಲಿಗೆ ದಾರಿಗಳನ್ನು ಸ್ವಚ್ಛವಾಗಿಡಿ. ಕಾಯಿ ಸಮಾನವಾಗಿ ಹಣ್ಣಾಗಲು ಬೆಳಕು ಬೀಳುವಂತೆ ನೋಡಿ." },
      pepper: { stageEn: "Berry filling", stageKn: "ಕಾಳು ತುಂಬುವ ಹಂತ", tipEn: "Protect vines during late rains and keep mulch around the base to hold winter moisture.", tipKn: "ಕೊನೆಯ ಮಳೆಯಲ್ಲಿ ಬಳ್ಳಿಗಳನ್ನು ಕಾಪಾಡಿ. ಚಳಿಗಾಲದ ತೇವಾಂಶ ಉಳಿಸಲು ಬುಡಕ್ಕೆ ಮುಚ್ಚಿಗೆ ಹಾಕಿ." }
    },
    {
      en: "November", kn: "ನವೆಂಬರ್", seasonEn: "Cool Post-Monsoon", seasonKn: "ಮಳೆಗಾಲದ ನಂತರ",
      paddy: { stageEn: "Grain ripening", stageKn: "ಕಾಳು ಬಲಿಯುವಿಕೆ", tipEn: "Drain standing water about 10–12 days before harvest so grains ripen evenly and soil firms up for cutting.", tipKn: "ಕೊಯ್ಲಿಗೆ 10–12 ದಿನ ಮೊದಲು ನೀರು ಬಸಿಯಿರಿ; ಆಗ ಕಾಳು ಚೆನ್ನಾಗಿ ಬಲಿಯುತ್ತದೆ." },
      wheat: { stageEn: "Main Rabi sowing", stageKn: "ಮುಖ್ಯ ಹಿಂಗಾರು ಬಿತ್ತನೆ", tipEn: "Optimal month to sow wheat in most regions. Use clean treated seed at proper depth and spacing.", tipKn: "ಬಹುತೇಕ ಪ್ರದೇಶಗಳಲ್ಲಿ ಗೋಧಿ ಬಿತ್ತಲು ಉತ್ತಮ ತಿಂಗಳು. ಸರಿಯಾದ ಆಳ ಮತ್ತು ಅಂತರದಲ್ಲಿ ಶುದ್ಧ ಬೀಜ ಬಿತ್ತಿ." },
      vegetables: { stageEn: "Growth & staking", stageKn: "ಬೆಳವಣಿಗೆ ಮತ್ತು ಆಧಾರ", tipEn: "Stake climbing tomatoes and beans early. Give steady light watering and scout undersides of leaves for pests.", tipKn: "ಟೊಮೆಟೊ ಮತ್ತು ಬೀನ್ಸ್ ಬಳ್ಳಿಗೆ ಆಧಾರ ಕೊಡಿ. ಹಗುರ ನೀರು ಕೊಟ್ಟು ಎಲೆಗಳ ಕೆಳಭಾಗದಲ್ಲಿ ಕೀಟ ಪರೀಕ್ಷಿಸಿ." },
      sugarcane: { stageEn: "Early harvest start", stageKn: "ಕೊಯ್ಲು ಆರಂಭ", tipEn: "Stop irrigation 2–3 weeks before cutting mature fields. Keep clean stubble if planning a ratoon crop.", tipKn: "ಬಲಿತ ಕಬ್ಬು ಕಡಿಯುವ 2–3 ವಾರ ಮೊದಲು ನೀರು ನಿಲ್ಲಿಸಿ. ಕೂಳೆ ಬೆಳೆ ಬೇಕಿದ್ದರೆ ಬುಡವನ್ನು ಸ್ವಚ್ಛವಾಗಿಡಿ." },
      maize: { stageEn: "Rabi maize sowing", stageKn: "ಹಿಂಗಾರು ಮೆಕ್ಕೆಜೋಳ ಬಿತ್ತನೆ", tipEn: "Sow Rabi maize where winter frost is mild. Maintain even moisture during germination and early growth.", tipKn: "ಚಳಿ ತೀವ್ರವಿಲ್ಲದ ಪ್ರದೇಶಗಳಲ್ಲಿ ಹಿಂಗಾರು ಮೆಕ್ಕೆಜೋಳ ಬಿತ್ತಬಹುದು. ಮೊಳಕೆ ಸಮಯದಲ್ಲಿ ತೇವಾಂಶ ಕಾಪಾಡಿ." },
      cotton: { stageEn: "Main cotton picking", stageKn: "ಮುಖ್ಯ ಹತ್ತಿ ಬಿಡಿಸುವಿಕೆ", tipEn: "Pick cotton after morning dew dries so fibre stays bright and dry. Store in clean cloth or dry bags.", tipKn: "ಬೆಳಗಿನ ಇಬ್ಬನಿ ಆರುವುದರ ನಂತರ ಹತ್ತಿ ಬಿಡಿಸಿ. ಶುದ್ಧ, ಒಣ ಚೀಲಗಳಲ್ಲಿ ಸಂಗ್ರಹಿಸಿ." },
      fruits: { stageEn: "Mango rest & orchard clean", stageKn: "ಮಾವು ವಿಶ್ರಾಂತಿ ಮತ್ತು ಸ್ವಚ್ಛತೆ", tipEn: "Keep mature mango trees dry so flower buds form properly. Lightly irrigate young saplings and banana plots.", tipKn: "ಹೂ ಮೊಗ್ಗು ಬರಲು ಬಲಿತ ಮಾವಿನ ಮರಕ್ಕೆ ನೀರು ಕಡಿಮೆ ಇಡಿ. ಹೊಸ ಸಸಿ ಮತ್ತು ಬಾಳೆಗೆ ಹಗುರ ನೀರು ಕೊಡಿ." },
      areca: { stageEn: "Harvest & irrigation start", stageKn: "ಕೊಯ್ಲು ಮತ್ತು ನೀರಾವರಿ ಆರಂಭ", tipEn: "Harvest ripe bunches in dry weather. Restart light watering once topsoil begins drying out.", tipKn: "ಒಣ ಹವೆಯಲ್ಲಿ ಅಡಿಕೆ ಕೊಯ್ಲು ಮಾಡಿ. ಮೇಲ್ಪದರದ ಮಣ್ಣು ಒಣಗಲು ಆರಂಭಿಸಿದರೆ ಹಗುರವಾಗಿ ನೀರು ಕೊಡಿ." },
      coffee: { stageEn: "Early Arabica picking", stageKn: "ಅರೇಬಿಕಾ ಕೊಯ್ಲು ಆರಂಭ", tipEn: "Prepare pulping and drying area cleanly. Pick early ripe cherries as soon as they turn red.", tipKn: "ಕಾಫಿ ಒಣಗಿಸುವ ಅಂಗಳ ಸ್ವಚ್ಛಗೊಳಿಸಿ. ಮೊದಲು ಹಣ್ಣಾದ ಕೆಂಪು ಕಾಫಿ ಕಾಯಿಗಳನ್ನು ಆಯ್ದು ಕೊಯ್ಲು ಮಾಡಿ." },
      pepper: { stageEn: "Light watering if dry", stageKn: "ಅಗತ್ಯವಿದ್ದರೆ ನೀರಾವರಿ", tipEn: "In dry patches, water young vines gently. Prepare clean mats for upcoming harvest.", tipKn: "ಒಣ ಜಾಗದಲ್ಲಿ ಹೊಸ ಬಳ್ಳಿಗೆ ನೀರು ಕೊಡಿ. ಕೊಯ್ಲಿಗೆ ಸ್ವಚ್ಛವಾದ ಚಾಪೆಗಳನ್ನು ಸಿದ್ಧಪಡಿಸಿ." }
    },
    {
      en: "December", kn: "ಡಿಸೆಂಬರ್", seasonEn: "Cool Dry Winter", seasonKn: "ಚಳಿಗಾಲ",
      paddy: { stageEn: "Kharif harvest & storage", stageKn: "ಮುಂಗಾರು ಕೊಯ್ಲು ಮತ್ತು ಸಂಗ್ರಹ", tipEn: "Harvest when 85–90% of panicles turn golden. Sun-dry grain well before storing in clean, dry bags.", tipKn: "ಶೇ. 85–90 ತೆನೆಗಳು ಚಿನ್ನದ ಬಣ್ಣವಾದಾಗ ಕೊಯ್ಲು ಮಾಡಿ. ಚೆನ್ನಾಗಿ ಒಣಗಿಸಿ ಒಣ ಚೀಲಗಳಲ್ಲಿ ಸಂಗ್ರಹಿಸಿ." },
      wheat: { stageEn: "Crown root irrigation", stageKn: "ಮೊದಲ ಮುಖ್ಯ ನೀರಾವರಿ", tipEn: "Give the crucial first irrigation around 20–25 days after sowing (crown root stage) and manage early weeds.", tipKn: "ಬಿತ್ತನೆಯ 20–25 ದಿನಗಳಲ್ಲಿ ಮೊದಲ ಮುಖ್ಯ ನೀರಾವರಿ ಕೊಡಿ ಮತ್ತು ಆರಂಭದ ಕಳೆಗಳನ್ನು ತೆಗೆಯಿರಿ." },
      vegetables: { stageEn: "Winter harvest & frost care", stageKn: "ಚಳಿಗಾಲದ ಕೊಯ್ಲು", tipEn: "Harvest leafy greens, peas, carrot, and tomato regularly. Water lightly on frosty mornings to reduce cold damage.", tipKn: "ಸೊಪ್ಪು, ಬಟಾಣಿ, ಕ್ಯಾರೆಟ್ ಮತ್ತು ಟೊಮೆಟೊ ನಿಯಮಿತವಾಗಿ ಕೊಯ್ಲು ಮಾಡಿ. ತೀವ್ರ ಚಳಿ ಇದ್ದರೆ ಬೆಳಗ್ಗೆ ಹಗುರ ನೀರು ಕೊಡಿ." },
      sugarcane: { stageEn: "Harvest peak & ratoon care", stageKn: "ಕೊಯ್ಲು ಮತ್ತು ಕೂಳೆ ಆರೈಕೆ", tipEn: "Send harvested cane promptly so sugar weight stays high. After cutting, loosen row soil if keeping a ratoon crop.", tipKn: "ಕಬ್ಬು ಕಡಿದ ತಕ್ಷಣ ಸಾಗಿಸಿ. ಕೂಳೆ ಬೆಳೆ ಇಟ್ಟುಕೊಳ್ಳುವುದಾದರೆ ಸಾಲುಗಳ ಮಣ್ಣನ್ನು ಹಗುರಗೊಳಿಸಿ." },
      maize: { stageEn: "Rabi weeding & growth", stageKn: "ಹಿಂಗಾರು ಕಳೆ ಮತ್ತು ಬೆಳವಣಿಗೆ", tipEn: "Control weeds in young Rabi maize and apply split fertilizer on moist soil. Scout whorls for armyworm.", tipKn: "ಎಳೆಯ ಹಿಂಗಾರು ಮೆಕ್ಕೆಜೋಳದಲ್ಲಿ ಕಳೆ ತೆಗೆದು ಗೊಬ್ಬರ ಕೊಡಿ. ಸುಳಿ ಹುಳುವಿನ ಬಗ್ಗೆ ಗಮನ ಇರಲಿ." },
      cotton: { stageEn: "Picking & grading", stageKn: "ಬಿಡಿಸುವಿಕೆ ಮತ್ತು ವಿಂಗಡಣೆ", tipEn: "Continue clean picking as bolls open and keep batches dry. Avoid mixing trash or leaves with harvested cotton.", tipKn: "ಅರಳಿದ ಕಾಯಿಗಳನ್ನು ಶುದ್ಧವಾಗಿ ಬಿಡಿಸಿ ಒಣ ಜಾಗದಲ್ಲಿ ಇಡಿ. ಎಲೆ ಅಥವಾ ಕಸ ಬೆರೆಯದಂತೆ ನೋಡಿ." },
      fruits: { stageEn: "Pre-bloom mango watch", stageKn: "ಮಾವು ಹೂ ಪೂರ್ವ ಆರೈಕೆ", tipEn: "Inspect mango shoots for early panicle emergence. Protect young banana leaves in cold nights with steady moisture.", tipKn: "ಮಾವಿನ ಚಿಗುರುಗಳಲ್ಲಿ ಹೂ ಆರಂಭವಾಗುತ್ತಿದೆಯೇ ಗಮನಿಸಿ. ಚಳಿಯಿಂದ ಬಾಳೆ ಗಿಡಗಳನ್ನು ಕಾಪಾಡಿ." },
      areca: { stageEn: "Main harvest & drying", stageKn: "ಮುಖ್ಯ ಕೊಯ್ಲು ಮತ್ತು ಒಣಗಿಸುವಿಕೆ", tipEn: "Dry harvested nuts evenly to avoid fungus. Maintain gentle irrigation every 5–7 days in dry gardens.", tipKn: "ಕೊಯ್ಲು ಮಾಡಿದ ಅಡಿಕೆ ಬೂಷ್ಟಾಗದಂತೆ ಸಮಾನವಾಗಿ ಒಣಗಿಸಿ. ಪ್ರತಿ 5–7 ದಿನಗಳಿಗೆ ಒಮ್ಮೆ ನೀರು ಕೊಡಿ." },
      coffee: { stageEn: "Arabica harvest peak", stageKn: "ಅರೇಬಿಕಾ ಕೊಯ್ಲು", tipEn: "Pick ripe cherries regularly and dry evenly on raised tables or clean concrete yards.", tipKn: "ಹಣ್ಣಾದ ಕಾಫಿಯನ್ನು ನಿಯಮಿತವಾಗಿ ಕೊಯ್ಲು ಮಾಡಿ, ಸ್ವಚ್ಛ ಅಂಗಳದಲ್ಲಿ ಸಮಾನವಾಗಿ ಒಣಗಿಸಿ." },
      pepper: { stageEn: "Early harvest", stageKn: "ಕರಿಮೆಣಸು ಕೊಯ್ಲು ಆರಂಭ", tipEn: "Check spikes closely and start picking mature ones. Keep dried berries sealed against morning dew.", tipKn: "ಗೊಂಚಲುಗಳನ್ನು ಪರಿಶೀಲಿಸಿ ಬಲಿತ ಕರಿಮೆಣಸು ಕೊಯ್ಲು ಆರಂಭಿಸಿ. ಇಬ್ಬನಿ ತಾಗದಂತೆ ಒಣ ಕಾಳುಗಳನ್ನು ರಕ್ಷಿಸಿ." }
    }
  ];

  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  }

  function initCalendar() {
    const select = document.getElementById("calendar-month-select");
    const grid = document.getElementById("calendar-grid");
    const seasonPill = document.getElementById("calendar-season-pill");
    const chipsWrap = document.getElementById("calendar-crop-chips");
    const countLabel = document.getElementById("calendar-crop-count");
    if (!select || !grid) return;

    const getLang = () => (window.CompanyUI ? window.CompanyUI.getLang() : "en");
    let currentMonth = new Date().getMonth();
    let selected = new Set(DEFAULT_SELECTED);

    const populateSelect = (lang) => {
      select.innerHTML = "";
      MONTHS.forEach((m, idx) => {
        const opt = document.createElement("option");
        opt.value = String(idx);
        opt.textContent = lang === "kn" ? m.kn : m.en;
        if (idx === currentMonth) opt.selected = true;
        select.appendChild(opt);
      });
    };

    const renderChips = (lang) => {
      if (!chipsWrap) return;
      chipsWrap.innerHTML = "";

      CROPS.forEach((crop) => {
        const isActive = selected.has(crop.key);
        const btn = createEl("button", isActive ? "crop-chip active" : "crop-chip");
        btn.type = "button";
        btn.setAttribute("aria-pressed", String(isActive));
        btn.dataset.cropChip = crop.key;

        const icon = createEl("span", "crop-chip-icon", crop.icon);
        icon.setAttribute("aria-hidden", "true");
        const label = createEl("span", "", lang === "kn" ? crop.kn : crop.en);

        btn.appendChild(icon);
        btn.appendChild(label);

        btn.addEventListener("click", () => {
          if (selected.has(crop.key)) {
            if (selected.size === 1) return; // keep at least 1 visible card
            selected.delete(crop.key);
          } else {
            selected.add(crop.key);
          }
          render();
        });

        chipsWrap.appendChild(btn);
      });

      const allSelected = selected.size === CROPS.length;
      const actionBtn = createEl("button", "crop-chip crop-chip-action");
      actionBtn.type = "button";
      actionBtn.textContent = allSelected
        ? (lang === "kn" ? "ಮೂಲ 4 ತೋರಿಸಿ" : "Default 4")
        : (lang === "kn" ? "ಎಲ್ಲಾ 10 ತೋರಿಸಿ" : "Show all 10");
      actionBtn.addEventListener("click", () => {
        selected = allSelected ? new Set(DEFAULT_SELECTED) : new Set(CROPS.map((c) => c.key));
        render();
      });
      chipsWrap.appendChild(actionBtn);
    };

    const render = () => {
      const lang = getLang();
      const data = MONTHS[currentMonth] || MONTHS[0];
      populateSelect(lang);
      renderChips(lang);

      if (seasonPill) {
        seasonPill.textContent = lang === "kn" ? `ಋತು: ${data.seasonKn}` : `Season: ${data.seasonEn}`;
      }

      if (countLabel) {
        countLabel.textContent = lang === "kn"
          ? `${selected.size} / ${CROPS.length} ಬೆಳೆಗಳು`
          : `Showing ${selected.size} of ${CROPS.length} crops`;
      }

      grid.innerHTML = "";
      CROPS.filter((crop) => selected.has(crop.key)).forEach((crop) => {
        const info = data[crop.key];
        if (!info) return;
        const card = createEl("article", "calendar-card");
        card.dataset.crop = crop.key;

        const head = createEl("div", "calendar-crop-head");
        const icon = createEl("div", "calendar-crop-icon", crop.icon);
        icon.setAttribute("aria-hidden", "true");

        const titleWrap = document.createElement("div");
        titleWrap.appendChild(createEl("h3", "", lang === "kn" ? crop.kn : crop.en));
        titleWrap.appendChild(createEl("div", "calendar-stage", lang === "kn" ? info.stageKn : info.stageEn));

        head.appendChild(icon);
        head.appendChild(titleWrap);

        const tip = createEl("p", "", lang === "kn" ? info.tipKn : info.tipEn);
        card.appendChild(head);
        card.appendChild(tip);
        grid.appendChild(card);
      });
    };

    select.addEventListener("change", () => {
      const next = parseInt(select.value, 10);
      if (!Number.isNaN(next) && next >= 0 && next < MONTHS.length) {
        currentMonth = next;
        render();
      }
    });

    window.addEventListener("msf:langchange", render);
    render();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initCalendar, { once: true });
  } else {
    initCalendar();
  }
})();
