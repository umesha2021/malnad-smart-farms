(() => {
  const MONTHS = [
    {
      en: "January", kn: "ಜನವರಿ", seasonEn: "Post-Monsoon / Dry", seasonKn: "ಚಳಿಗಾಲ / ಒಣ ಹವೆ",
      areca: { stageEn: "Harvest & irrigation", stageKn: "ಕೊಯ್ಲು ಮತ್ತು ನೀರಾವರಿ", tipEn: "Continue regular drip or basin watering every 5–7 days. Finish harvesting ripe bunches and dry nuts properly.", tipKn: "ಪ್ರತಿ 5–7 ದಿನಗಳಿಗೆ ಒಮ್ಮೆ ನೀರು ಕೊಡಿ. ಹಣ್ಣಾದ ಅಡಿಕೆ ಕೊಯ್ಲು ಮಾಡಿ ಚೆನ್ನಾಗಿ ಒಣಗಿಸಿ." },
      paddy: { stageEn: "Rabi / Summer nursery", stageKn: "ಹಿಂಗಾರು / ಬೇಸಿಗೆ ನರ್ಸರಿ", tipEn: "If water is available for summer paddy, prepare raised nursery beds and check seed germination.", tipKn: "ನೀರಿದ್ದರೆ ಬೇಸಿಗೆ ಭತ್ತಕ್ಕೆ ನರ್ಸರಿ ಮಡಿಗಳನ್ನು ಸಿದ್ಧಪಡಿಸಿ ಮತ್ತು ಬೀಜದ ಮೊಳಕೆ ಪರೀಕ್ಷಿಸಿ." },
      coffee: { stageEn: "Arabica harvest", stageKn: "ಅರೇಬಿಕಾ ಕಾಫಿ ಕೊಯ್ಲು", tipEn: "Pick ripe red cherries selectively. Start light irrigation only if soil turns very dry after harvest.", tipKn: "ಕೆಂಪಗೆ ಹಣ್ಣಾದ ಕಾಫಿ ಹಣ್ಣುಗಳನ್ನು ಮಾತ್ರ ಆಯ್ದು ಕೊಯ್ಲು ಮಾಡಿ. ಮಣ್ಣು ತುಂಬಾ ಒಣಗಿದರೆ ಮಾತ್ರ ನೀರು ಕೊಡಿ." },
      pepper: { stageEn: "Peak harvest", stageKn: "ಕರಿಮೆಣಸು ಕೊಯ್ಲು", tipEn: "Harvest spikes when 1–2 berries turn red. Dry cleanly on mats in sunlight for better quality.", tipKn: "ಗೊಂಚಲಿನಲ್ಲಿ 1–2 ಕಾಳುಗಳು ಕೆಂಪಾದಾಗ ಕೊಯ್ಲು ಮಾಡಿ. ಚಾಪೆಯ ಮೇಲೆ ಬಿಸಿಲಿನಲ್ಲಿ ಚೆನ್ನಾಗಿ ಒಣಗಿಸಿ." }
    },
    {
      en: "February", kn: "ಫೆಬ್ರವರಿ", seasonEn: "Dry / Late Winter", seasonKn: "ಬೇಸಿಗೆ ಆರಂಭ",
      areca: { stageEn: "Summer watering", stageKn: "ಬೇಸಿಗೆ ನೀರಾವರಿ", tipEn: "Mulch palm basins with dry leaves or coconut husk to save moisture. Watch for mite attack in warm weather.", tipKn: "ತೇವಾಂಶ ಉಳಿಸಲು ಅಡಿಕೆ ಬುಡಕ್ಕೆ ಒಣ ಎಲೆ ಅಥವಾ ಹೊಟ್ಟು ಮುಚ್ಚಿಗೆ ಹಾಕಿ. ನುಸಿ ರೋಗದ ಬಗ್ಗೆ ಗಮನ ಇರಲಿ." },
      paddy: { stageEn: "Summer transplanting", stageKn: "ಬೇಸಿಗೆ ನಾಟಿ", tipEn: "Transplant young seedlings (20–25 days old) evenly. Keep shallow standing water for the first two weeks.", tipKn: "20–25 ದಿನದ ಸಸಿಗಳನ್ನು ಸಮಾನ ಅಂತರದಲ್ಲಿ ನಾಟಿ ಮಾಡಿ. ಮೊದಲ 2 ವಾರ ಸ್ವಲ್ಪ ನೀರು ನಿಲ್ಲಿಸಿ." },
      coffee: { stageEn: "Robusta harvest", stageKn: "ರೋಬಸ್ಟಾ ಕಾಫಿ ಕೊಯ್ಲು", tipEn: "Complete Robusta picking and clean drying yards. Plan blossom shower timing where sprinklers are used.", tipKn: "ರೋಬಸ್ಟಾ ಕೊಯ್ಲು ಮುಗಿಸಿ. ಸ್ಪ್ರಿಂಕ್ಲರ್ ಇದ್ದರೆ ಹೂ ಬಿಡುವ ನೀರಾವರಿ ಯೋಜಿಸಿ." },
      pepper: { stageEn: "Finish harvest", stageKn: "ಕೊಯ್ಲು ಮುಕ್ತಾಯ", tipEn: "Finish remaining berry harvest and grade dried pepper. Remove weak runners and keep vines tied securely.", tipKn: "ಉಳಿದ ಕರಿಮೆಣಸು ಕೊಯ್ಲು ಮುಗಿಸಿ. ಒಣಗಿದ ಬಳ್ಳಿಗಳನ್ನು ಕತ್ತರಿಸಿ, ಕಾಂಡಕ್ಕೆ ಸರಿಯಾಗಿ ಕಟ್ಟಿ." }
    },
    {
      en: "March", kn: "ಮಾರ್ಚ್", seasonEn: "Hot Summer", seasonKn: "ಬಿಸಿ ಬೇಸಿಗೆ",
      areca: { stageEn: "Heat & moisture care", stageKn: "ಬಿಸಿಲು ಮತ್ತು ತೇವಾಂಶ ರಕ್ಷಣೆ", tipEn: "Water early morning or evening to reduce evaporation. Lime-wash exposed young palm trunks to prevent sunburn.", tipKn: "ಬೆಳಗ್ಗೆ ಅಥವಾ ಸಂಜೆ ನೀರು ಕೊಡಿ. ಸಸಿಗಳ ಕಾಂಡಕ್ಕೆ ಬಿಸಿಲು ತಾಗದಂತೆ ಸುಣ್ಣ ಹಚ್ಚಿ." },
      paddy: { stageEn: "Weeding & growth", stageKn: "ಕಳೆ ನಿಯಂತ್ರಣ", tipEn: "Weed summer plots early and apply split nitrogen only on moist soil. Drain briefly if pests increase.", tipKn: "ಬೇಸಿಗೆ ಭತ್ತದಲ್ಲಿ ಕಳೆ ತೆಗೆಯಿರಿ. ತೇವ ಮಣ್ಣಿನಲ್ಲಿ ಮಾತ್ರ ಗೊಬ್ಬರ ಕೊಡಿ." },
      coffee: { stageEn: "Blossom shower", stageKn: "ಹೂ ಮಳೆ / ಹೂ ಬಿಡುವ ಕಾಲ", tipEn: "After natural or sprinkler blossom shower, avoid heavy spraying during peak bloom so bees can pollinate.", tipKn: "ಹೂ ಮಳೆ ಬಂದಾಗ ಜೇನುನೊಣಗಳಿಗೆ ತೊಂದರೆ ಆಗದಂತೆ ಹೂ ಬಿಡುವ ಸಮಯದಲ್ಲಿ ಸಿಂಪಡಣೆ ತಪ್ಪಿಸಿ." },
      pepper: { stageEn: "Mulching & shade", stageKn: "ಮುಚ್ಚಿಗೆ ಮತ್ತು ನೆರಳು", tipEn: "Protect vine bases from midday sun with dry leaf mulch. Keep young vines watered every few days.", tipKn: "ಬಳ್ಳಿಯ ಬುಡಕ್ಕೆ ಒಣ ಎಲೆ ಮುಚ್ಚಿಗೆ ಹಾಕಿ. ಹೊಸ ಬಳ್ಳಿಗಳಿಗೆ ನಿಯಮಿತವಾಗಿ ನೀರು ಕೊಡಿ." }
    },
    {
      en: "April", kn: "ಏಪ್ರಿಲ್", seasonEn: "Pre-Monsoon Summer", seasonKn: "ಮುಂಗಾರು ಪೂರ್ವ ಬೇಸಿಗೆ",
      areca: { stageEn: "Summer irrigation peak", stageKn: "ಗರಿಷ್ಠ ಬೇಸಿಗೆ ನೀರಾವರಿ", tipEn: "Check drip lines for blocks. Maintain steady moisture to reduce tender nut dropping.", tipKn: "ಡ್ರಿಪ್ ಪೈಪ್‌ಗಳಲ್ಲಿ ತಡೆ ಇದೆಯೇ ಪರಿಶೀಲಿಸಿ. ಎಳೆಯ ಅಡಿಕೆ ಉದುರುವುದನ್ನು ತಡೆಯಲು ತೇವಾಂಶ ಕಾಪಾಡಿ." },
      paddy: { stageEn: "Panicle & harvest prep", stageKn: "ಕೊಯ್ಲು ಸಿದ್ಧತೆ", tipEn: "Protect flowering summer paddy from heat stress. Drain water 10–12 days before harvest for even ripening.", tipKn: "ಹೂ ಬಿಡುವ ಸಮಯದಲ್ಲಿ ನೀರು ಕೊರತೆ ಆಗದಂತೆ ನೋಡಿ. ಕೊಯ್ಲಿಗೆ 10–12 ದಿನ ಮೊದಲು ನೀರು ಬಸಿಯಿರಿ." },
      coffee: { stageEn: "Backing shower & shade", stageKn: "ಬ್ಯಾಕಿಂಗ್ ಮಳೆ ಮತ್ತು ನೆರಳು", tipEn: "Check fruit set after backing showers. Maintain balanced shade trees before the hot peak ends.", tipKn: "ಬ್ಯಾಕಿಂಗ್ ಮಳೆಯ ನಂತರ ಕಾಯಿ ಕಟ್ಟುವುದನ್ನು ಗಮನಿಸಿ. ನೆರಳು ಮರಗಳನ್ನು ಸಮತೋಲನದಲ್ಲಿ ಇಡಿ." },
      pepper: { stageEn: "Clean channels", stageKn: "ಕಾಲುವೆ ಸ್ವಚ್ಛತೆ", tipEn: "Water young vines if pre-monsoon showers delay. Start collecting compost and lime for monsoon prep.", tipKn: "ಮಳೆ ತಡವಾದರೆ ಹೊಸ ಬಳ್ಳಿಗೆ ನೀರು ಕೊಡಿ. ಮಳೆಗಾಲಕ್ಕೆ ಗೊಬ್ಬರ ಮತ್ತು ಸುಣ್ಣ ಸಂಗ್ರಹಿಸಿ." }
    },
    {
      en: "May", kn: "ಮೇ", seasonEn: "Pre-Monsoon Prep", seasonKn: "ಮಳೆಗಾಲದ ಸಿದ್ಧತೆ",
      areca: { stageEn: "Drainage & Bordeaux prep", stageKn: "ಬಸಿಕಾಲುವೆ ಮತ್ತು ಬೋರ್ಡೋ ಸಿದ್ಧತೆ", tipEn: "Clean garden drainage trenches before heavy rains. Plan the first preventive spray against koleroga (fruit rot).", tipKn: "ಭಾರೀ ಮಳೆಗೆ ಮುನ್ನ ತೋಟದ ಬಸಿಕಾಲುವೆಗಳನ್ನು ಸ್ವಚ್ಛಗೊಳಿಸಿ. ಕೊಳೆ ರೋಗ ತಡೆಗೆ ಸಿದ್ಧತೆ ಮಾಡಿ." },
      paddy: { stageEn: "Kharif land prep", stageKn: "ಮುಂಗಾರು ಭೂಮಿ ಸಿದ್ಧತೆ", tipEn: "Plough fields after pre-monsoon showers. Choose disease-tolerant local varieties and check seed quality.", tipKn: "ಮುಂಗಾರು ಪೂರ್ವ ಮಳೆಯ ನಂತರ ಉಳುಮೆ ಮಾಡಿ. ಸ್ಥಳೀಯ ರೋಗ ನಿರೋಧಕ ಬೀಜಗಳನ್ನು ಆಯ್ಕೆ ಮಾಡಿ." },
      coffee: { stageEn: "Pit prep & pruning", stageKn: "ಗುಂಡಿ ತಯಾರಿ ಮತ್ತು ಕಸಿ", tipEn: "Apply lime if soil is acidic based on soil test. Prepare pits for gap-filling before June rains.", tipKn: "ಮಣ್ಣು ಪರೀಕ್ಷೆಯ ಆಧಾರದ ಮೇಲೆ ಸುಣ್ಣ ಹಾಕಿ. ಜೂನ್ ಮಳೆಗೆ ಮುನ್ನ ಸಸಿ ನೆಡಲು ಗುಂಡಿ ತೋಡಿ." },
      pepper: { stageEn: "New vine prep", stageKn: "ಹೊಸ ಬಳ್ಳಿ ಸಿದ್ಧತೆ", tipEn: "Apply compost around base before rains. Tie standards and prepare healthy cuttings for June planting.", tipKn: "ಮಳೆಗೆ ಮುನ್ನ ಬುಡಕ್ಕೆ ಕಾಂಪೋಸ್ಟ್ ಹಾಕಿ. ಜೂನ್ ನಾಟಿಗೆ ಆರೋಗ್ಯಕರ ಬಳ್ಳಿ ಕಡ್ಡಿಗಳನ್ನು ಸಿದ್ಧಪಡಿಸಿ." }
    },
    {
      en: "June", kn: "ಜೂನ್", seasonEn: "Southwest Monsoon", seasonKn: "ನೈಋತ್ಯ ಮುಂಗಾರು",
      areca: { stageEn: "Fruit rot (Koleroga) watch", stageKn: "ಕೊಳೆ ರೋಗ ಎಚ್ಚರಿಕೆ", tipEn: "Watch closely during continuous rain. Ensure zero waterlogging and spray Bordeaux mixture on clear-day breaks.", tipKn: "ನಿರಂತರ ಮಳೆಯಲ್ಲಿ ಕೊಳೆ ರೋಗದ ಬಗ್ಗೆ ಎಚ್ಚರಿಕೆ ವಹಿಸಿ. ನೀರು ನಿಲ್ಲದಂತೆ ನೋಡಿ; ಮಳೆ ಬಿಡುವಾಗ ಬೋರ್ಡೋ ದ್ರಾವಣ ಸಿಂಪಡಿಸಿ." },
      paddy: { stageEn: "Nursery sowing", stageKn: "ಮುಂಗಾರು ನರ್ಸರಿ ಬಿತ್ತನೆ", tipEn: "Sow Kharif paddy nursery after good rain. Keep bunds strong to hold water safely.", tipKn: "ಉತ್ತಮ ಮಳೆ ಬಂದ ನಂತರ ಮುಂಗಾರು ನರ್ಸರಿ ಬಿತ್ತನೆ ಮಾಡಿ. ನೀರು ನಿಲ್ಲಿಸಲು ಬದುಗಳನ್ನು ಗಟ್ಟಿ ಮಾಡಿ." },
      coffee: { stageEn: "Gap filling & shade", stageKn: "ಸಸಿ ನೆಡುವುದು ಮತ್ತು ನೆರಳು", tipEn: "Plant new coffee seedlings and shade saplings with the onset of monsoon. Keep drainage outlets open.", tipKn: "ಮಳೆಗಾಲ ಆರಂಭದಲ್ಲಿ ಹೊಸ ಕಾಫಿ ಮತ್ತು ನೆರಳು ಸಸಿ ನೆಡಿ. ನೀರು ಹರಿಯಲು ಕಾಲುವೆ ತೆರೆದಿಡಿ." },
      pepper: { stageEn: "Monsoon planting", stageKn: "ಕರಿಮೆಣಸು ನಾಟಿ", tipEn: "Best month to plant rooted pepper cuttings against support trees. Avoid water standing at the root zone.", tipKn: "ಆಧಾರ ಮರಗಳ ಬುಡಕ್ಕೆ ಕರಿಮೆಣಸು ಸಸಿ ನೆಡಲು ಉತ್ತಮ ತಿಂಗಳು. ಬುಡದಲ್ಲಿ ನೀರು ನಿಲ್ಲದಂತೆ ನೋಡಿ." }
    },
    {
      en: "July", kn: "ಜುಲೈ", seasonEn: "Heavy Monsoon", seasonKn: "ಭಾರೀ ಮಳೆಗಾಲ",
      areca: { stageEn: "Monsoon protection", stageKn: "ಮಳೆಗಾಲದ ರಕ್ಷಣೆ", tipEn: "Inspect fallen nuts daily for fruit rot. Keep drainage channels open so roots can breathe.", tipKn: "ಉದುರಿದ ಅಡಿಕೆಗಳಲ್ಲಿ ಕೊಳೆ ರೋಗ ಇದೆಯೇ ಪ್ರತಿದಿನ ನೋಡಿ. ಬೇರುಗಳಿಗೆ ಗಾಳಿ ಸಿಗಲು ಬಸಿಕಾಲುವೆ ತೆರೆದಿಡಿ." },
      paddy: { stageEn: "Kharif transplanting", stageKn: "ಮುಂಗಾರು ನಾಟಿ", tipEn: "Transplant 20–25 day seedlings at uniform spacing. Do not leave standing water too deep after planting.", tipKn: "20–25 ದಿನದ ಸಸಿಗಳನ್ನು ಸಮಾನ ಅಂತರದಲ್ಲಿ ನಾಟಿ ಮಾಡಿ. ನಾಟಿ ನಂತರ ಹೆಚ್ಚು ಆಳವಾದ ನೀರು ನಿಲ್ಲಿಸಬೇಡಿ." },
      coffee: { stageEn: "Drainage & wet rot check", stageKn: "ಬಸಿಕಾಲುವೆ ಮತ್ತು ರೋಗ ತಪಾಸಣೆ", tipEn: "Clear fallen leaves blocking drains. Check bushes for black rot in shady, damp corners.", tipKn: "ಕಾಲುವೆಗಳಲ್ಲಿ ಅಡ್ಡ ಇರುವ ಎಲೆಗಳನ್ನು ತೆರೆಯಿರಿ. ನೆರಳಿನ ಜಾಗದಲ್ಲಿ ಕಪ್ಪು ಕೊಳೆ ರೋಗ ಪರೀಕ್ಷಿಸಿ." },
      pepper: { stageEn: "Quick wilt watch", stageKn: "ಶೀಘ್ರ ಸೊರಗು ರೋಗ ಎಚ್ಚರಿಕೆ", tipEn: "Tie new shoots loosely to support trees. Clear excess shade and watch for yellowing leaves or quick wilt.", tipKn: "ಹೊಸ ಚಿಗುರುಗಳನ್ನು ಮರಕ್ಕೆ ಮೃದುವಾಗಿ ಕಟ್ಟಿ. ಎಲೆ ಹಳದಿಯಾಗುವುದನ್ನು ಮತ್ತು ಸೊರಗು ರೋಗವನ್ನು ಗಮನಿಸಿ." }
    },
    {
      en: "August", kn: "ಆಗಸ್ಟ್", seasonEn: "Peak Monsoon", seasonKn: "ಮುಂಗಾರು ಮಳೆ",
      areca: { stageEn: "Drainage & spray break", stageKn: "ಬಸಿಕಾಲುವೆ ಮತ್ತು ಸಿಂಪಡಣೆ", tipEn: "Repeat preventive koleroga protection if monsoon breaks allow dry hours. Weed lightly without harming roots.", tipKn: "ಮಳೆ ಬಿಡುವಿರುವ ಸಮಯದಲ್ಲಿ ಕೊಳೆ ರೋಗ ತಡೆ ಮುಂದುವರಿಸಿ. ಬೇರಿಗೆ ಹಾನಿಯಾಗದಂತೆ ಹಗುರವಾಗಿ ಕಳೆ ತೆಗೆಯಿರಿ." },
      paddy: { stageEn: "Weeding & top dressing", stageKn: "ಕಳೆ ಮತ್ತು ಮೇಲು ಗೊಬ್ಬರ", tipEn: "Remove weeds 20–30 days after transplanting. Apply split fertilizer when water level is shallow.", tipKn: "ನಾಟಿಯ 20–30 ದಿನಗಳಲ್ಲಿ ಕಳೆ ತೆಗೆಯಿರಿ. ನೀರು ಕಡಿಮೆ ಇರುವಾಗ ಮೇಲು ಗೊಬ್ಬರ ಕೊಡಿ." },
      coffee: { stageEn: "Weeding & shade regulation", stageKn: "ಕಳೆ ಮತ್ತು ನೆರಳು ನಿಯಂತ್ರಣ", tipEn: "Clear heavy weeds gently and regulate dense shade branches to improve airflow.", tipKn: "ದಟ್ಟ ಕಳೆಗಳನ್ನು ಮೃದುವಾಗಿ ತೆಗೆಯಿರಿ. ಗಾಳಿ ಆಡಲು ದಟ್ಟವಾದ ನೆರಳು ಕೊಂಬೆಗಳನ್ನು ಸರಿಪಡಿಸಿ." },
      pepper: { stageEn: "Tying & drainage", stageKn: "ಬಳ್ಳಿ ಕಟ್ಟುವುದು", tipEn: "Keep growing vines tied upward. Avoid disturbing wet roots and remove infected fallen leaves.", tipKn: "ಬೆಳೆಯುವ ಬಳ್ಳಿಗಳನ್ನು ಮೇಲಕ್ಕೆ ಕಟ್ಟಿ. ತೇವ ಬೇರುಗಳಿಗೆ ತೊಂದರೆ ಕೊಡಬೇಡಿ, ರೋಗಗ್ರಸ್ತ ಎಲೆಗಳನ್ನು ತೆಗೆಯಿರಿ." }
    },
    {
      en: "September", kn: "ಸೆಪ್ಟೆಂಬರ್", seasonEn: "Late Monsoon", seasonKn: "ಹಿಂಗಾರು ಆರಂಭ",
      areca: { stageEn: "Manure & nutrition", stageKn: "ಗೊಬ್ಬರ ಮತ್ತು ಪೋಷಣೆ", tipEn: "Apply compost or recommended NPK around the basin ring after heavy rains ease. Cover with light soil.", tipKn: "ಭಾರೀ ಮಳೆ ಕಡಿಮೆಯಾದ ಮೇಲೆ ಅಡಿಕೆ ಬುಡಕ್ಕೆ ಕಾಂಪೋಸ್ಟ್ ಮತ್ತು ಶಿಫಾರಿತ ಗೊಬ್ಬರ ಹಾಕಿ ಮಣ್ಣು ಮುಚ್ಚಿ." },
      paddy: { stageEn: "Tillering & pest check", stageKn: "ಕವಲು ಮತ್ತು ಕೀಟ ತಪಾಸಣೆ", tipEn: "Inspect leaves for stem borer or leaf folder. Maintain shallow water rather than flooding deeply.", tipKn: "ಕಾಂಡ ಕೊರೆಯುವ ಹುಳು ಅಥವಾ ಎಲೆ ಸುರುಳಿ ಹುಳು ಇದೆಯೇ ನೋಡಿ. ಆಳ ನೀರಿಗಿಂತ ತೆಳು ನೀರು ಸಾಕು." },
      coffee: { stageEn: "Post-monsoon nutrition", stageKn: "ಮಳೆಗಾಲದ ನಂತರದ ಗೊಬ್ಬರ", tipEn: "Apply second round of nutrition when soil is moist. Start planning post-monsoon shade work.", tipKn: "ಮಣ್ಣಿನಲ್ಲಿ ತೇವ ಇರುವಾಗಲೇ ಎರಡನೇ ಸುತ್ತಿನ ಗೊಬ್ಬರ ಕೊಡಿ." },
      pepper: { stageEn: "Spike development", stageKn: "ಗೊಂಚಲು ಬೆಳವಣಿಗೆ", tipEn: "Apply organic manure or potash-rich feed around the drip zone. Watch for pollu beetle on berries.", tipKn: "ಬಳ್ಳಿಯ ಬುಡಕ್ಕೆ ಸಾವಯವ ಗೊಬ್ಬರ ಕೊಡಿ. ಕಾಳುಗಳಲ್ಲಿ ಪೊಳ್ಳು ಹುಳುವಿನ ಬಗ್ಗೆ ಗಮನವಿರಲಿ." }
    },
    {
      en: "October", kn: "ಅಕ್ಟೋಬರ್", seasonEn: "Northeast / Retreating Rain", seasonKn: "ಹಿಂಗಾರು ಮಳೆ",
      areca: { stageEn: "Early harvest & mulching", stageKn: "ಮೊದಲ ಕೊಯ್ಲು ಮತ್ತು ಮುಚ್ಚಿಗೆ", tipEn: "Keep basins weed-free and begin harvesting early mature bunches. Start planning dry-season drip checks.", tipKn: "ತೋಟ ಸ್ವಚ್ಛವಾಗಿಡಿ, ಬಲಿತ ಗೊನೆ ಕೊಯ್ಲು ಆರಂಭಿಸಿ. ಬೇಸಿಗೆ ಡ್ರಿಪ್ ವ್ಯವಸ್ಥೆ ಪರಿಶೀಲಿಸಲು ಸಿದ್ಧರಾಗಿ." },
      paddy: { stageEn: "Flowering stage", stageKn: "ಹೂ ಬಿಡುವ ಹಂತ", tipEn: "Avoid moisture stress during flowering and grain filling. Monitor for neck blast after humid nights.", tipKn: "ಹೂ ಬಿಡುವ ಮತ್ತು ಕಾಳು ಕಟ್ಟುವ ಸಮಯದಲ್ಲಿ ನೀರು ಕೊರತೆ ಆಗದಂತೆ ನೋಡಿ. ಬೆಂಕಿ ರೋಗದ ಬಗ್ಗೆ ಎಚ್ಚರಿಕೆ ಇರಲಿ." },
      coffee: { stageEn: "Berry ripening", stageKn: "ಕಾಫಿ ಕಾಯಿ ಬಲಿಯುವಿಕೆ", tipEn: "Keep estate paths clean for harvest. Check shade lightly so sunlight reaches ripening berries evenly.", tipKn: "ಕೊಯ್ಲಿಗೆ ದಾರಿಗಳನ್ನು ಸ್ವಚ್ಛವಾಗಿಡಿ. ಕಾಯಿ ಸಮಾನವಾಗಿ ಹಣ್ಣಾಗಲು ಬೆಳಕು ಬೀಳುವಂತೆ ನೋಡಿ." },
      pepper: { stageEn: "Berry filling", stageKn: "ಕಾಳು ತುಂಬುವ ಹಂತ", tipEn: "Protect vines during late rains and keep mulch around the base to hold winter moisture.", tipKn: "ಕೊನೆಯ ಮಳೆಯಲ್ಲಿ ಬಳ್ಳಿಗಳನ್ನು ಕಾಪಾಡಿ. ಚಳಿಗಾಲದ ತೇವಾಂಶ ಉಳಿಸಲು ಬುಡಕ್ಕೆ ಮುಚ್ಚಿಗೆ ಹಾಕಿ." }
    },
    {
      en: "November", kn: "ನವೆಂಬರ್", seasonEn: "Post-Monsoon", seasonKn: "ಮಳೆಗಾಲದ ನಂತರ",
      areca: { stageEn: "Harvest & irrigation start", stageKn: "ಕೊಯ್ಲು ಮತ್ತು ನೀರಾವರಿ ಆರಂಭ", tipEn: "Harvest ripe bunches in dry weather. Restart light watering once topsoil begins drying out.", tipKn: "ಒಣ ಹವೆಯಲ್ಲಿ ಅಡಿಕೆ ಕೊಯ್ಲು ಮಾಡಿ. ಮೇಲ್ಪದರದ ಮಣ್ಣು ಒಣಗಲು ಆರಂಭಿಸಿದರೆ ಹಗುರವಾಗಿ ನೀರು ಕೊಡಿ." },
      paddy: { stageEn: "Grain ripening", stageKn: "ಕಾಳು ಬಲಿಯುವಿಕೆ", tipEn: "Drain standing water about 10–12 days before harvest so grains ripen evenly and soil dries for cutting.", tipKn: "ಕೊಯ್ಲಿಗೆ 10–12 ದಿನ ಮೊದಲು ನೀರು ಬಸಿಯಿರಿ; ಆಗ ಕಾಳು ಚೆನ್ನಾಗಿ ಬಲಿಯುತ್ತದೆ." },
      coffee: { stageEn: "Early Arabica picking", stageKn: "ಅರೇಬಿಕಾ ಕೊಯ್ಲು ಆರಂಭ", tipEn: "Prepare pulping and drying area cleanly. Pick early ripe cherries as soon as they turn red.", tipKn: "ಕಾಫಿ ಒಣಗಿಸುವ ಅಂಗಳ ಸ್ವಚ್ಛಗೊಳಿಸಿ. ಮೊದಲು ಹಣ್ಣಾದ ಕೆಂಪು ಕಾಫಿ ಕಾಯಿಗಳನ್ನು ಆಯ್ದು ಕೊಯ್ಲು ಮಾಡಿ." },
      pepper: { stageEn: "Light watering if dry", stageKn: "ಅಗತ್ಯವಿದ್ದರೆ ನೀರಾವರಿ", tipEn: "In dry patches, water young vines gently. Watch for birds and prepare clean mats for upcoming harvest.", tipKn: "ಒಣ ಜಾಗದಲ್ಲಿ ಹೊಸ ಬಳ್ಳಿಗೆ ನೀರು ಕೊಡಿ. ಕೊಯ್ಲಿಗೆ ಸ್ವಚ್ಛವಾದ ಚಾಪೆಗಳನ್ನು ಸಿದ್ಧಪಡಿಸಿ." }
    },
    {
      en: "December", kn: "ಡಿಸೆಂಬರ್", seasonEn: "Cool Dry Winter", seasonKn: "ಚಳಿಗಾಲ",
      areca: { stageEn: "Main harvest & drying", stageKn: "ಮುಖ್ಯ ಕೊಯ್ಲು ಮತ್ತು ಒಣಗಿಸುವಿಕೆ", tipEn: "Dry harvested nuts evenly to avoid fungus. Maintain gentle irrigation every 5–7 days in dry gardens.", tipKn: "ಕೊಯ್ಲು ಮಾಡಿದ ಅಡಿಕೆ ಬೂಷ್ಟಾಗದಂತೆ ಸಮಾನವಾಗಿ ಒಣಗಿಸಿ. ಪ್ರತಿ 5–7 ದಿನಗಳಿಗೆ ಒಮ್ಮೆ ನೀರು ಕೊಡಿ." },
      paddy: { stageEn: "Kharif harvest & storage", stageKn: "ಮುಂಗಾರು ಕೊಯ್ಲು ಮತ್ತು ಸಂಗ್ರಹ", tipEn: "Harvest when 85–90% of panicles turn golden. Sun-dry grain well before storing in clean, dry bags.", tipKn: "ಶೇ. 85–90 ತೆನೆಗಳು ಚಿನ್ನದ ಬಣ್ಣವಾದಾಗ ಕೊಯ್ಲು ಮಾಡಿ. ಚೆನ್ನಾಗಿ ಒಣಗಿಸಿ ಒಣ ಚೀಲಗಳಲ್ಲಿ ಸಂಗ್ರಹಿಸಿ." },
      coffee: { stageEn: "Arabica harvest peak", stageKn: "ಅರೇಬಿಕಾ ಕೊಯ್ಲು", tipEn: "Pick ripe cherries regularly and dry evenly on raised tables or clean concrete yards.", tipKn: "ಹಣ್ಣಾದ ಕಾಫಿಯನ್ನು ನಿಯಮಿತವಾಗಿ ಕೊಯ್ಲು ಮಾಡಿ, ಸ್ವಚ್ಛ ಅಂಗಳದಲ್ಲಿ ಸಮಾನವಾಗಿ ಒಣಗಿಸಿ." },
      pepper: { stageEn: "Early harvest", stageKn: "ಕರಿಮೆಣಸು ಕೊಯ್ಲು ಆರಂಭ", tipEn: "Check spikes closely and start picking mature ones. Keep dried berries sealed against morning dew.", tipKn: "ಗೊಂಚಲುಗಳನ್ನು ಪರಿಶೀಲಿಸಿ ಬಲಿತ ಕರಿಮೆಣಸು ಕೊಯ್ಲು ಆರಂಭಿಸಿ. ಇಬ್ಬನಿ ತಾಗದಂತೆ ಒಣ ಕಾಳುಗಳನ್ನು ರಕ್ಷಿಸಿ." }
    }
  ];

  const CROPS = [
    { key: "areca", icon: "🌴", en: "Areca", kn: "ಅಡಿಕೆ" },
    { key: "paddy", icon: "🌾", en: "Paddy", kn: "ಭತ್ತ" },
    { key: "coffee", icon: "☕", en: "Coffee", kn: "ಕಾಫಿ" },
    { key: "pepper", icon: "🌿", en: "Pepper", kn: "ಕರಿಮೆಣಸು" }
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
    if (!select || !grid) return;

    const getLang = () => (window.CompanyUI ? window.CompanyUI.getLang() : "en");
    let currentMonth = new Date().getMonth();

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

    const render = () => {
      const lang = getLang();
      const data = MONTHS[currentMonth] || MONTHS[0];
      populateSelect(lang);

      if (seasonPill) {
        seasonPill.textContent = lang === "kn" ? `ಋತು: ${data.seasonKn}` : `Season: ${data.seasonEn}`;
      }

      grid.innerHTML = "";
      CROPS.forEach((crop) => {
        const info = data[crop.key];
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
