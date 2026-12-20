(function () {
  function c(
    id, name, localName, icon, iconBg, season, area, moisture, health, yieldStr, status,
    stage, stagePct, duration, soil, ph, tempRain, varieties, spacing, npk, irrigation, pests, desc,
    plots, tasks
  ) {
    const base = moisture;
    const chart = status === "attention"
      ? [Math.min(88, base + 14), Math.min(86, base + 11), base + 8, base + 5, base + 3, base + 1, base]
      : [Math.max(35, base - 4), Math.max(35, base - 2), base - 1, base + 1, base, base + 2, base];

    return {
      id,
      name,
      localName,
      icon,
      iconBg,
      season,
      area,
      moisture,
      health,
      yield: yieldStr,
      status,
      stage,
      stagePct,
      stageMeta: `${season} Season • Duration: ${duration} • ${status === "attention" ? "Irrigation queued" : "Telemetry optimal"}`,
      fourthTitle: "Season & pH",
      fourthVal: `${ph} pH`,
      fourthSub: `${season} • ${duration}`,
      duration,
      soil,
      ph,
      tempRain,
      varieties,
      spacing,
      npk,
      irrigation,
      pests,
      desc,
      chart,
      plots: plots || [
        { plot: `${name} Block A1`, variety: varieties.split(",")[0].trim(), area, moisture, status }
      ],
      tasks: tasks || [
        { text: `Check ${name} soil moisture & root zone`, time: status === "attention" ? "06:30 PM" : "05:00 PM", done: false },
        { text: `Inspect ${name} leaves for early pest signs`, time: "Done", done: true },
        { text: `Review ${season} nutrient schedule`, time: "Tomorrow", done: false }
      ]
    };
  }

  window.AGRI_CATEGORIES = [
    {
      id: "horticulture",
      name: "Horticulture Crops (ತೋಟಗಾರಿಕೆ ಬೆಳೆ)",
      localName: "ತೋಟಗಾರಿಕೆ ಬೆಳೆ • Pomology, Olericulture, Plantation, Flowers, Spices & Medicinal",
      desc: "Complete Karnataka & Indian horticulture: Fruit Crops, Vegetables, Plantation, Flowers, Spices & Medicinal Plants.",
      icon: "🥭",
      iconBg: "#fdf4e1",
      accent: "#e0a43b",
      totalAcres: "42.5 Acres",
      subCategories: [
        {
          id: "fruits",
          name: "Fruit Crops (Pomology)",
          localName: "ಹಣ್ಣಿನ ಬೆಳೆಗಳು",
          desc: "Mango, Banana, Pomegranate, Sapota, Papaya, Grapes & Guava",
          icon: "🥭",
          iconBg: "#fdf4e1",
          accent: "#e0a43b",
          crops: [
            c("mango", "Mango", "ಮಾವು", "🥭", "#fdf4e1", "Perennial", "6.5 ac", 66, "97.4%", "9.8 t", "healthy",
              "Fruit Sizing", 74, "110–130 days (fruiting)", "Deep red loamy / laterite", "5.5–7.5", "24–32°C • 750–1,200 mm",
              "Alphonso, Kesar, Mallika, Raspuri, Totapuri", "10m × 10m pit planting", "FYM 50 kg + NPK 750:200:700 g/tree/yr",
              "Basin drip every 5 days during marble-to-egg fruit stage", "Mango hopper, powdery mildew — Neem oil 3% & sulphur spray",
              "Alphonso & Kesar blocks are in active fruit sizing with steady organic basin mulching.",
              [
                { plot: "Orchard Block M1", variety: "Alphonso", area: "3.5 ac", moisture: 67, status: "healthy" },
                { plot: "Orchard Block M2", variety: "Kesar", area: "3.0 ac", moisture: 65, status: "healthy" }
              ]),
            c("banana", "Banana", "ಬಾಳೆ", "🍌", "#fef9df", "Perennial", "4.8 ac", 74, "96.8%", "14.2 t", "healthy",
              "Bunch Filling", 80, "11–13 months", "Rich well-drained clay loam", "6.0–7.5", "20–35°C • 1,200–1,800 mm",
              "Yelakki (Ney Poovan), Nanjangud Rasabale (GI), Grand Naine (G9)", "1.8m × 1.8m tissue culture", "NPK 200:60:300 g/plant + FYM 10 kg",
              "Daily inline drip 12–16 L/plant; avoid waterlogging", "Sigatoka leaf spot & pseudostem weevil — Propiconazole / traps",
              "Yelakki & Nanjangud Rasabale bunches are filling evenly with propping poles secured.",
              [
                { plot: "Valley Plot B1", variety: "Yelakki Bale", area: "2.8 ac", moisture: 75, status: "healthy" },
                { plot: "Valley Plot B2", variety: "Nanjangud Rasabale", area: "2.0 ac", moisture: 73, status: "healthy" }
              ]),
            c("pomegranate", "Pomegranate", "ದಾಳಿಂಬೆ", "🍎", "#fcecf0", "Perennial", "2.5 ac", 61, "96.5%", "5.1 t", "healthy",
              "Aril Coloration", 76, "150–170 days", "Light loamy / medium black", "6.5–7.5", "22–35°C • Semi-arid",
              "Bhagwa, Super Bhagwa, Ganesh, Ruby", "4.5m × 3.0m", "NPK 500:250:500 g/plant/yr + Boron",
              "Controlled deficit drip to prevent fruit cracking", "Bacterial blight & fruit borer — Copper oxychloride & bagging",
              "Bhagwa fruits developing deep ruby color with near-zero fruit cracking."),
            c("sapota", "Sapota (Chikoo)", "ಸಪೋಟಾ", "🥝", "#f4efe6", "Perennial", "2.0 ac", 63, "97.1%", "6.2 t", "healthy",
              "Fruit Maturation", 70, "240 days (flower to harvest)", "Alluvial & sandy loam", "6.0–8.0", "20–34°C • Tropical",
              "Kalipatti, Cricket Ball, DHS-1, PKM-1", "8m × 8m", "FYM 40 kg + NPK 1000:500:500 g/tree",
              "Basin irrigation every 7–10 days in summer", "Chikoo moth & leaf spot — Neem kernel extract 5%"),
            c("papaya", "Papaya", "ಪಪ್ಪಾಯಿ", "🍈", "#fdf1df", "Year-round", "1.8 ac", 68, "95.8%", "18.5 t", "healthy",
              "Flowering & Fruit Set", 62, "9–10 months first harvest", "Fertile sandy loam (zero stagnation)", "6.0–7.0", "22–32°C • Frost-free",
              "Red Lady 786, Arka Surya, Coorg Honey Dew", "1.8m × 1.8m", "NPK 250:250:500 g/plant/yr in 6 splits",
              "Light drip irrigation every 2–3 days; collar must stay dry", "Papaya ringspot virus & aphids — Yellow sticky traps & barrier crops"),
            c("grapes", "Grapes", "ದ್ರಾಕ್ಷಿ", "🍇", "#f2ecfa", "Perennial", "2.4 ac", 59, "96.4%", "10.8 t", "healthy",
              "Veraison / Sugar Rise", 78, "120–135 days post-pruning", "Well-drained gravelly sandy loam", "6.5–7.8", "18–35°C • Dry ripening",
              "Thompson Seedless, Sharad Seedless, Bangalore Blue (GI)", "3.0m × 1.8m Bower/Y-trellis", "NPK 300:200:450 kg/ha + Micronutrients",
              "Drip irrigation tapered before harvest for higher Brix", "Downy mildew & thrips — Bordeaux / Spinosad rotation"),
            c("guava", "Guava", "ಸೀಬೆ ಹಣ್ಣು", "🍐", "#eaf6ea", "Perennial", "2.0 ac", 62, "97.0%", "8.0 t", "healthy",
              "Mrig Bahar Fruiting", 66, "110–130 days", "Light sandy loam to clay loam", "5.5–7.5", "20–30°C • Hardy",
              "Allahabad Safeda, Sardar (L-49), Arka Mridula, Taiwan Pink", "6m × 6m (3m×2m ultra-high)", "FYM 25 kg + NPK 500:250:500 g/tree",
              "Drip every 4–6 days during fruiting for crisp pulp", "Fruit fly & wilt — Methyl eugenol traps & Trichoderma")
          ]
        },
        {
          id: "vegetables",
          name: "Vegetable Crops (Olericulture)",
          localName: "ತರಕಾರಿ ಬೆಳೆಗಳು",
          desc: "Tomato, Brinjal (Mattugulla), Onion, Potato, Green Chilli, Beans & Cabbage",
          icon: "🍅",
          iconBg: "#fdecec",
          accent: "#c93b3b",
          crops: [
            c("tomato", "Tomato", "ಟೊಮ್ಯಾಟೋ", "🍅", "#fdecec", "Kharif / Rabi", "2.4 ac", 44, "91.8%", "11.6 t", "attention",
              "First Harvest", 86, "110–130 days", "Red sandy loam rich in organic matter", "6.0–7.0", "20–28°C • Moderate",
              "Arka Rakshak, Arka Vikas, Nandi, Shivam Hybrid", "90 cm × 45 cm raised bed", "NPK 120:80:80 kg/ha + Calcium nitrate",
              "Open Ridge T2 at 44% — trigger 40-min drip irrigation immediately", "Fruit borer & early blight — Pheromone traps & Mancozeb",
              "Arka Rakshak hybrid clusters turning bright red; Open Ridge T2 queued for evening drip.",
              [
                { plot: "Polyhouse T1", variety: "Arka Rakshak", area: "1.0 ac", moisture: 68, status: "healthy" },
                { plot: "Open Ridge T2", variety: "Nandi Hybrid", area: "1.4 ac", moisture: 44, status: "attention" }
              ]),
            c("brinjal", "Brinjal (Mattugulla)", "ಬದನೆಕಾಯಿ", "🍆", "#f3ebfa", "Kharif / Rabi", "1.8 ac", 63, "95.6%", "9.4 t", "healthy",
              "Continuous Picking", 72, "120–140 days", "Fertile well-drained loam", "5.8–6.8", "22–30°C • Warm",
              "Udupi Mattugulla (GI), Arka Keshav, Arka Shirish", "75 cm × 60 cm", "FYM 25 t/ha + NPK 100:50:50 kg/ha",
              "Drip every 3–4 days to avoid bitter fruit set", "Shoot & fruit borer — Pheromone traps & clip infested tips"),
            c("onion", "Red & Rose Onion", "ಈರುಳ್ಳಿ", "🧅", "#f9ebf3", "Rabi / Kharif", "2.2 ac", 58, "95.4%", "8.4 t", "healthy",
              "Bulb Sizing", 70, "110–125 days", "Friable red/black loam", "6.0–7.2", "18–28°C • Dry curing",
              "Bangalore Rose Onion (GI), Bhima Super, Arka Kalyan", "15 cm × 10 cm", "NPK 100:50:80 kg/ha + Sulphur 30 kg",
              "Light sprinkler irrigation; stop 15 days prior to harvest", "Thrips & purple blotch — Blue sticky traps & neem spray"),
            c("potato", "Potato", "ಆಲೂಗಡ್ಡೆ", "🥔", "#f7efe3", "Rabi / Kharif", "2.0 ac", 65, "96.0%", "12.0 t", "healthy",
              "Tuber Bulking", 75, "90–110 days", "Loose sandy loam", "5.5–6.5", "15–24°C • Cool nights",
              "Kufri Jyoti, Kufri Pukhraj, Kufri Chipsona", "60 cm × 20 cm ridges", "NPK 120:100:120 kg/ha + Earthing up",
              "Consistent ridge moisture without saturation", "Late blight & aphids — Preventive copper / cymoxanil"),
            c("chilli", "Green & Byadgi Chilli", "ಮೆಣಸಿನಕಾಯಿ", "🌶️", "#fde9e6", "Kharif / Rabi", "1.8 ac", 62, "96.2%", "3.2 t", "healthy",
              "Pod Ripening", 78, "140–160 days", "Deep black cotton / red loam", "6.0–7.0", "22–32°C • Warm dry",
              "Byadgi Kaddi (GI), Byadgi Dabbi, Arka Lohit, G4", "60 cm × 45 cm", "NPK 100:50:50 kg/ha + FYM 20 t",
              "Moderate drip every 4–5 days; avoid wet foliage", "Thrips, mites & leaf curl — Yellow sticky traps & neem oil"),
            c("beans_cabbage", "French Beans & Cabbage", "ಹುರುಳಿಕಾಯಿ / ಎಲೆಕೋಸು", "🥬", "#e9f6ec", "Rabi / Kharif", "1.6 ac", 67, "96.7%", "10.5 t", "healthy",
              "Pod & Head Fill", 74, "65–85 days", "Rich loamy soil", "6.0–6.8", "16–25°C • Mild cool",
              "Arka Komal (Beans), Golden Acre & Saint (Cabbage)", "45 cm × 30 cm", "NPK 80:60:60 kg/ha + Boron",
              "Frequent light drip for crisp pods and tight heads", "Diamondback moth & pod borer — Bt spray & pheromone traps")
          ]
        },
        {
          id: "plantation",
          name: "Plantation Crops",
          localName: "ತೋಟದ ಬೆಳೆಗಳು",
          desc: "Coconut, Arecanut, Coffee, Cashew & Cocoa estates",
          icon: "🥥",
          iconBg: "#e9f5ed",
          accent: "#2e8b57",
          crops: [
            c("coconut", "Coconut", "ತೆಂಗು", "🥥", "#e9f5ed", "Perennial", "5.2 ac", 63, "98.0%", "8,400 nuts", "healthy",
              "Nut Maturation", 68, "Perennial (monthly bunches)", "Red sandy loam / coastal alluvial", "5.5–7.5", "25–34°C • 1,200–2,000 mm",
              "Tiptur Tall, Chowghat Orange Dwarf, Kalpa Raksha", "7.5m × 7.5m", "FYM 50 kg + NPK 500:320:1200 g/palm/yr",
              "Basin drip 45–60 L/palm/day in summer + husk trenching", "Rhinoceros beetle & eriophyid mite — Pheromone traps & neem cake",
              "Tiptur Tall palms show steady nut set with coconut husk rainwater trenches."),
            c("arecanut", "Arecanut", "ಅಡಿಕೆ", "🌴", "#e6f4ec", "Perennial", "3.6 ac", 71, "95.9%", "3.9 t", "healthy",
              "Kernel Hardening", 71, "Perennial (harvest Nov–Feb)", "Deep gravelly laterite / Malnad loam", "5.5–6.8", "20–32°C • 1,500–3,000 mm",
              "Mangala, Sumangala, Sirsi Local, Mohitnagar", "2.7m × 2.7m", "FYM 12 kg + NPK 100:40:140 g/palm/yr",
              "Micro-sprinklers or drip 20 L/palm/day", "Koleroga (fruit rot) — 1% Bordeaux mixture pre-monsoon"),
            c("coffee", "Coffee (Arabica & Robusta)", "ಕಾಫಿ", "☕", "#efeae6", "Perennial", "4.0 ac", 68, "98.2%", "2.2 t", "healthy",
              "Berry Ripening", 84, "Perennial (Nov–Feb picking)", "Humus-rich forest loam", "6.0–6.5", "15–26°C • 1,500–2,200 mm",
              "Chandragiri, Selection 795 (Arabica); CxR (Robusta)", "2.0m × 2.0m under silver oak", "NPK 120:90:120 kg/ha + Lime",
              "Blossom & backing showers (sprinkler in March if dry)", "White stem borer & coffee berry borer — Shade regulation & traps"),
            c("cashew", "Cashew", "ಗೋಡಂಬಿ", "🌰", "#f6efe4", "Perennial", "2.5 ac", 54, "96.1%", "1.9 t", "healthy",
              "Nut Set", 72, "Perennial (Feb–May harvest)", "Coastal sandy / red laterite slopes", "5.0–6.5", "24–36°C • Hardy",
              "Ullal-1, Ullal-3, Bhaskara, Vengurla-4", "7m × 7m", "FYM 25 kg + NPK 500:125:125 g/tree",
              "Protective irrigation during nut-filling boosts kernel size", "Tea mosquito bug — Neem & lambda-cyhalothrin at flush"),
            c("cocoa", "Cocoa", "ಕೋಕೋ", "🍫", "#eee7e3", "Perennial", "1.5 ac", 70, "96.8%", "1.4 t", "healthy",
              "Pod Ripening", 75, "Perennial (intercrop with Areca)", "Rich loamy under-canopy", "5.5–6.8", "22–30°C • High humidity",
              "Forastero, CCRP-1, VTLCC-1", "3m × 3m intercrop", "NPK 100:40:140 g/tree/yr",
              "Micro-sprinkler shared with arecanut palms", "Pod rot & mirid bugs — Remove infected pods & canopy airflow")
          ]
        },
        {
          id: "flowers",
          name: "Flower Crops (Floriculture)",
          localName: "ಹೂವಿನ ಬೆಳೆಗಳು",
          desc: "Jasmine (Mallige), Marigold, Rose, Chrysanthemum & Gerbera",
          icon: "🌼",
          iconBg: "#fef7dc",
          accent: "#d9941e",
          crops: [
            c("jasmine", "Jasmine (Mallige)", "ಮಲ್ಲಿಗೆ", "🤍", "#f6f8f5", "Perennial", "1.4 ac", 65, "97.6%", "3.1 t", "healthy",
              "Peak Bud Flush", 82, "Perennial (early morning pick)", "Well-drained sandy loam", "6.0–7.5", "22–32°C • Sunny",
              "Mysore Mallige (GI), Udupi Mallige (GI), Hadagali Mallige (GI)", "1.2m × 1.2m", "FYM 10 kg + NPK 60:120:120 g/bush",
              "Drip every 2–3 days after pruning", "Bud worm & red spider mite — Neem oil 3% & sulphur"),
            c("marigold", "Marigold", "ಚೆಂಡು ಹೂ", "🌼", "#fef7dc", "Kharif / Rabi / Zaid", "1.5 ac", 64, "97.0%", "4.4 t", "healthy",
              "Full Bloom", 82, "85–100 days", "Fertile loamy soil", "6.0–7.0", "18–30°C • Sunny",
              "Pusa Narangi Gainda, Pusa Basanti, Inca Orange", "45 cm × 45 cm", "NPK 90:90:75 kg/ha + Pinching at 30 days",
              "Drip every 3–4 days; morning picking before 8 AM", "Flower blight & mites — Good spacing & neem extract"),
            c("rose", "Rose (Open & Polyhouse)", "ಗುಲಾಬಿ", "🌹", "#fdecee", "Year-round", "1.0 ac", 66, "96.9%", "42,000 stems", "healthy",
              "Stem Elongation", 77, "Perennial cut-flower", "Deep clay loam / coco-peat", "6.0–6.8", "18–28°C • Controlled RH",
              "Taj Mahal, First Red, Bordeaux, Grand Gala", "30 cm × 15 cm double row", "Water-soluble NPK 19:19:19 + Ca/Mg",
              "Daily automated drip fertigation", "Powdery mildew & thrips — Sulphur vaporizer & sticky traps"),
            c("chrysanthemum", "Chrysanthemum", "ಸೇವಂತಿಗೆ", "💐", "#fdf5e4", "Rabi / Kharif", "1.2 ac", 62, "96.3%", "3.8 t", "healthy",
              "Bud Initiation", 74, "110–130 days", "Well-drained sandy loam", "6.2–7.0", "16–26°C • Short-day bloom",
              "Poornima White, Yellow Gold, Marigold Star", "30 cm × 30 cm", "NPK 120:120:100 kg/ha",
              "Regular light drip; avoid wetting open petals", "Aphids & leaf spot — Neem seed kernel extract")
          ]
        },
        {
          id: "spices",
          name: "Spices & Condiments",
          localName: "ಮಸಾಲೆ ಪದಾರ್ಥಗಳು",
          desc: "Black Pepper, Cardamom, Ginger, Turmeric & Tamarind",
          icon: "🫑",
          iconBg: "#e8f3ec",
          accent: "#225e40",
          crops: [
            c("pepper", "Black Pepper", "ಕರಿಮೆಣಸು", "🫑", "#e8f3ec", "Perennial", "2.0 ac", 70, "96.9%", "1.1 t", "healthy",
              "Spike Filling", 72, "Perennial (Dec–Feb harvest)", "Humus-rich forest / red laterite", "5.5–6.5", "20–30°C • 2,000 mm",
              "Panniyur-1, Panniyur-5, Karimunda, Subhakara", "Trained on Areca / Silver Oak", "FYM 10 kg + NPK 50:50:150 g/vine + Trichoderma",
              "Summer basin drip 8–10 L/vine", "Quick wilt (Phytophthora) — Trichoderma & Bordeaux paste"),
            c("cardamom", "Small Cardamom", "ಏಲಕ್ಕಿ", "🫛", "#eaf5ea", "Perennial", "1.5 ac", 74, "96.2%", "0.45 t", "healthy",
              "Capsule Maturity", 76, "Perennial (Aug–Dec pick)", "Deep forest loam under shade", "5.0–6.2", "15–25°C • 2,000–3,500 mm",
              "Coorg Green (GI), ICRI-1, ICRI-2, Njallani", "2.0m × 2.0m", "NPK 75:75:150 kg/ha + Leaf mulch",
              "Dry-spell misting maintains capsule plumpness", "Thrips & clump rot — Bio-control & shade regulation"),
            c("ginger", "Ginger", "ಶುಂಠಿ", "🫚", "#f7efe0", "Kharif", "1.8 ac", 64, "95.7%", "11.2 t", "healthy",
              "Rhizome Bulking", 71, "210–240 days", "Friable sandy/red loam", "5.8–6.8", "22–30°C • Humid",
              "Rio-de-Janeiro, Varada, Suprabha, Humnabad Local", "30 cm × 20 cm raised beds", "FYM 30 t/ha + NPK 75:50:50 kg/ha + Green mulch",
              "Mulched raised beds with controlled drip (zero waterlogging)", "Soft rot & shoot borer — Seed rhizome Trichoderma treatment"),
            c("turmeric", "Turmeric", "ಅರಿಶಿನ", "🧡", "#fef1d8", "Kharif", "2.0 ac", 63, "96.6%", "13.8 t", "healthy",
              "Rhizome Curing", 78, "240–270 days", "Fertile red/black loam", "5.8–7.0", "20–32°C • 1,500 mm",
              "Erode Local, Salem, Prathibha (high curcumin)", "45 cm × 20 cm ridges", "FYM 30 t/ha + NPK 60:60:120 kg/ha",
              "Irrigate every 7 days; stop 3 weeks before digging", "Leaf blotch & rhizome scale — Neem cake basal dose"),
            c("tamarind", "Tamarind", "ಹುಣಸೆ", "🟤", "#f2ece6", "Perennial", "2.0 ac", 49, "97.5%", "4.6 t", "healthy",
              "Pod Ripening", 81, "Perennial (Jan–Mar harvest)", "Deep alluvial to rocky dryland", "5.5–7.5", "25–38°C • Drought hardy",
              "PKM-1, Prathisthan, DTS-1, Tumkur Local", "10m × 10m", "FYM 25 kg + NPK 200:150:250 g/tree",
              "Rainfed hardy; drip during early establishment", "Pod borer & powdery mildew — Neem spray at tender pod stage")
          ]
        },
        {
          id: "medicinal",
          name: "Medicinal & Aromatic Plants",
          localName: "ಔಷಧೀಯ ಮತ್ತು ಸುಗಂಧ ಸಸ್ಯಗಳು",
          desc: "Ashwagandha, Aloe Vera, Lemongrass & Tulsi",
          icon: "🌿",
          iconBg: "#e8f5ec",
          accent: "#2e8b57",
          crops: [
            c("ashwagandha", "Ashwagandha", "ಅಶ್ವಗಂಧ", "🌿", "#e8f5ec", "Kharif / Rabi", "1.5 ac", 48, "96.4%", "0.65 t", "healthy",
              "Root Maturation", 77, "150–170 days", "Light sandy loam / red soil", "7.0–8.0", "20–32°C • Dry sunny",
              "Jawahar Asgand-20, Posita, Nagori", "30 cm × 10 cm", "Low-input FYM 10 t/ha + N20:P20",
              "Mostly rainfed; 1–2 light irrigations if dry", "Root rot & aphids — Well-drained ridges & neem oil"),
            c("aloevera", "Aloe Vera", "ಲೋಳೆಸರ", "🌵", "#eaf6ee", "Perennial", "1.4 ac", 45, "98.1%", "18.0 t", "healthy",
              "Gel Harvest", 75, "8–10 months first cut", "Light sandy / marginal dry soil", "6.5–8.0", "22–38°C • Very hardy",
              "IC-111271, AL-1, CIM-Sheetal", "60 cm × 45 cm", "FYM 15 t/ha + N50:P25:P25",
              "Light irrigation every 15–20 days in summer", "Mealybug & basal rot — Zero waterlogging"),
            c("lemongrass", "Lemongrass", "ನಿಂಬೆ ಹುಲ್ಲು", "🌾", "#edf6e8", "Perennial", "1.6 ac", 58, "97.2%", "110 L oil", "healthy",
              "3rd Leaf Cut", 72, "Perennial (3–4 cuts/yr)", "Well-drained loamy slopes", "5.5–7.5", "22–35°C • Sunny",
              "Krishna, Cauvery, Pragati, OD-19", "60 cm × 45 cm slips", "NPK 100:40:40 kg/ha after each cut",
              "Light irrigation every 10–12 days boosts citral oil %", "Termites & leaf rust — Wood ash / neem cake"),
            c("tulsi", "Holy Basil (Tulsi)", "ತುಳಸಿ", "🌱", "#e6f4ec", "Kharif / Year-round", "1.0 ac", 61, "97.8%", "2.1 t", "healthy",
              "Flowering Top Cut", 79, "90–100 days per harvest", "Rich sandy loam", "6.0–7.5", "20–32°C • Warm",
              "CIM-Ayu, Krishna Tulsi, Rama Tulsi", "45 cm × 45 cm", "Vermicompost 8 t/ha + N40:P20",
              "Light irrigation every 5–7 days", "Leaf roller — Organic neem extract")
          ]
        }
      ]
    },
    {
      id: "cereals",
      name: "Cereals & Millets",
      localName: "ಆಹಾರ ಧಾನ್ಯಗಳು ಮತ್ತು ಸಿರಿಧಾನ್ಯಗಳು",
      desc: "Staple Grains (Rice, Wheat, Maize) & Nutri-Millets (Ragi, Jowar, Bajra, Foxtail)",
      icon: "🌾",
      iconBg: "#eef6e8",
      accent: "#2e8b57",
      totalAcres: "34.0 Acres",
      subCategories: [
        {
          id: "major_cereals",
          name: "Major Cereals",
          localName: "ಪ್ರಮುಖ ಆಹಾರ ಧಾನ್ಯಗಳು",
          desc: "Rice (Paddy), Winter Wheat & Maize",
          icon: "🌾",
          iconBg: "#e6f4ec",
          accent: "#2e8b57",
          crops: [
            c("paddy", "Rice (Paddy)", "ಭತ್ತ", "🌾", "#e6f4ec", "Kharif / Rabi", "10.0 ac", 78, "96.4%", "14.5 t", "healthy",
              "Panicle Initiation", 64, "120–145 days", "Clayey alluvial & paddy loam", "5.5–7.0", "22–32°C • 1,200–2,000 mm",
              "Sona Masoori, Pusa Basmati 1121, IR-64, Swarna, Ponni", "20 cm × 15 cm (SRI 25×25)", "NPK 120:60:60 kg/ha + Zinc sulphate",
              "Maintain 3–5 cm standing water; drain 10 days before harvest", "Stem borer & blast — Pheromone traps & tricyclazole",
              "Paddy fields maintaining ideal shallow water depth with zero pest alerts.",
              [
                { plot: "Riverbed B1", variety: "Sona Masoori", area: "6.0 ac", moisture: 79, status: "healthy" },
                { plot: "Riverbed B2", variety: "Basmati 1121", area: "4.0 ac", moisture: 77, status: "healthy" }
              ]),
            c("wheat", "Winter Wheat", "ಗೋಧಿ", "🌾", "#fdf4e1", "Rabi", "6.5 ac", 71, "98.1%", "9.2 t", "healthy",
              "Grain Filling", 79, "110–125 days", "Well-drained fertile clay loam", "6.0–7.5", "12–24°C • Cool winter",
              "HD-3086, HD-2967, Lok-1, Sharbati, DBW-187", "20 cm row spacing (100 kg seed/ha)", "NPK 120:60:40 kg/ha (split N)",
              "5 critical stages: CRI (21d), tillering, jointing, flowering, milk", "Yellow rust & aphids — Resistant seed & propiconazole"),
            c("maize", "Maize (Corn)", "ಮೆಕ್ಕೆಜೋಳ", "🌽", "#fef7dc", "Kharif / Rabi / Zaid", "4.0 ac", 46, "92.4%", "7.4 t", "attention",
              "Silking & Cob Fill", 60, "95–110 days", "Deep fertile loamy soil", "5.8–7.2", "20–30°C • 600–900 mm",
              "Ganga-5, Deccan-103, HQPM-1, NK-6240", "60 cm × 20 cm", "NPK 150:75:60 kg/ha + Zinc",
              "Moisture 46% — schedule furrow irrigation at silking stage", "Fall armyworm — Pheromone traps & emamectin benzoate")
          ]
        },
        {
          id: "millets",
          name: "Millets (Siridhanya)",
          localName: "ಸಿರಿಧಾನ್ಯಗಳು (Nutri-Cereals)",
          desc: "Ragi, Jowar, Bajra, Foxtail (Navane) & Little Millet (Saame)",
          icon: "🌿",
          iconBg: "#e9f5ed",
          accent: "#3b8c5c",
          crops: [
            c("ragi", "Finger Millet (Ragi)", "ರಾಗಿ", "🌿", "#e9f5ed", "Kharif / Rabi", "7.5 ac", 57, "97.8%", "6.8 t", "healthy",
              "Earhead Filling", 73, "105–120 days", "Red loamy to light black", "5.5–7.5", "22–32°C • 500–900 mm",
              "GPU-28, Indaf-5, MR-1, KMR-301", "22.5 cm × 10 cm", "FYM 7.5 t/ha + NPK 50:40:25 kg/ha",
              "Largely rainfed; 1 protective irrigation at flowering", "Neck & finger blast — GPU-28 variety & seed treatment"),
            c("jowar", "Sorghum (Jowar)", "ಜೋಳ", "🌾", "#f2f5ea", "Kharif / Rabi", "3.0 ac", 52, "96.5%", "3.6 t", "healthy",
              "Grain Hardening", 75, "105–120 days", "Medium to deep black cotton", "6.0–8.0", "25–35°C • 450–750 mm",
              "Maldandi (M-35-1), CSH-16, CSV-15, SPV-2217", "45 cm × 15 cm", "NPK 80:40:40 kg/ha",
              "Drought tolerant; 1–2 irrigations at boot & grain fill", "Shoot fly & stem borer — Early sowing & neem spray"),
            c("bajra", "Pearl Millet (Bajra)", "ಸಜ್ಜೆ", "🌾", "#f5f3e8", "Kharif", "1.5 ac", 49, "96.9%", "2.1 t", "healthy",
              "Panicle Maturity", 79, "80–95 days", "Light sandy & arid loam", "6.5–8.0", "26–38°C • 350–600 mm",
              "HHB-67, ICMH-9233, Pusa Composite 443", "45 cm × 12 cm", "NPK 60:30:20 kg/ha",
              "Rainfed hardy; thrives in dry zones", "Downy mildew & ergot — Metalaxyl seed treatment"),
            c("foxtail", "Foxtail & Little Millet", "ನವಣೆ ಮತ್ತು ಸಾಮೆ", "🌾", "#eef5eb", "Kharif", "1.5 ac", 50, "97.4%", "1.4 t", "healthy",
              "Panicle Ripening", 76, "75–90 days", "Shallow red/gravelly dryland", "5.5–7.5", "22–34°C • 350–550 mm",
              "SiA-3085, HMT-100-1 (Foxtail); OLM-203 (Little)", "22.5 cm × 7.5 cm", "Organic compost 5 t/ha + N20:P20",
              "100% rainfed resilient small millet", "Minimal pest pressure; bird scaring near maturity")
          ]
        }
      ]
    },
    {
      id: "pulses",
      name: "Pulses (Legumes)",
      localName: "ಬೇಳೆಕಾಳುಗಳು • Protein Crops & Nitrogen Fixers",
      desc: "Kharif & Rabi Pulses: Tur (Arhar), Moong, Urad, Chickpea (Chana) & Lentil",
      icon: "🫘",
      iconBg: "#eef5ee",
      accent: "#2e8b57",
      totalAcres: "13.5 Acres",
      subCategories: [
        {
          id: "kharif_pulses",
          name: "Kharif Pulses",
          localName: "ಮುಂಗಾರು ಬೇಳೆಕಾಳುಗಳು",
          desc: "Red Gram (Tur), Green Gram (Moong) & Black Gram (Urad)",
          icon: "🫘",
          iconBg: "#eef5ee",
          accent: "#2e8b57",
          crops: [
            c("tur", "Red Gram (Tur / Arhar)", "ತೊಗರಿ", "🫘", "#eef5ee", "Kharif", "4.5 ac", 58, "96.2%", "3.4 t", "healthy",
              "Pod Maturation", 75, "150–180 days", "Deep well-drained loam / black soil", "6.0–7.5", "22–34°C • 600–900 mm",
              "TS-3R, BSMR-736, ICPH-2671, Pusa-991", "90 cm × 30 cm", "Rhizobium seed coat + NPK 25:50:25 kg/ha",
              "Rainfed hardy; 1 life-saving irrigation at pod fill", "Pod borer (Helicoverpa) — HaNPV bio-spray & pheromone traps"),
            c("moong", "Green Gram (Moong)", "ಹೆಸರುಕಾಳು", "🟢", "#eaf6eb", "Kharif / Zaid", "2.5 ac", 56, "96.7%", "1.4 t", "healthy",
              "Pod Picking", 80, "65–75 days", "Well-drained loamy soil", "6.2–7.5", "25–35°C • Short duration",
              "Pusa Vishal, Samrat, BGS-9, Selection-4", "30 cm × 10 cm", "Rhizobium + NPK 20:40:20 kg/ha",
              "2–3 light irrigations if grown in summer Zaid", "Yellow mosaic virus & whitefly — Resistant seeds & neem oil"),
            c("urad", "Black Gram (Urad)", "ಉದ್ದಿನ ಕಾಳು", "⚫", "#eff2ef", "Kharif", "2.0 ac", 59, "96.0%", "1.2 t", "healthy",
              "Pod Development", 72, "75–85 days", "Heavy clay loam to black soil", "6.0–7.5", "24–34°C • 600–800 mm",
              "T-9, Pant U-31, TAU-1, Rashmi", "30 cm × 10 cm", "Rhizobium + NPK 20:40:20 kg/ha",
              "Avoid waterlogging; drainage furrows essential", "Powdery mildew & pod borer — Sulphur dust & neem spray")
          ]
        },
        {
          id: "rabi_pulses",
          name: "Rabi Pulses",
          localName: "ಹಿಂಗಾರು ಬೇಳೆಕಾಳುಗಳು",
          desc: "Chickpea (Bengal Gram / Chana), Lentil (Masoor) & Field Pea",
          icon: "🥣",
          iconBg: "#f6f2e8",
          accent: "#b77b16",
          crops: [
            c("chickpea", "Chickpea (Bengal Gram)", "ಕಡಲೆ ಕಾಳು", "🥣", "#f6f2e8", "Rabi", "2.5 ac", 51, "97.1%", "2.1 t", "healthy",
              "Pod Filling", 74, "105–120 days", "Residual-moisture black soil", "6.0–8.0", "15–26°C • Cool dry",
              "JG-11, Annigeri-1, Pusa-362, Kabuli KAK-2", "30 cm × 10 cm", "Rhizobium + NPK 20:40:20 kg/ha",
              "1–2 light irrigations (pre-flowering & pod fill); never overwater", "Wilt & pod borer — Trichoderma seed coat & bird perches"),
            c("lentil", "Lentil (Masoor)", "ಮಸೂರು ಬೇಳೆ", "🟠", "#faefe6", "Rabi", "1.0 ac", 53, "96.5%", "0.7 t", "healthy",
              "Seed Maturation", 78, "110–125 days", "Alluvial & light loam", "6.0–7.5", "14–24°C • Cool",
              "Pusa Vaibhav, L-4147, IPL-316", "25 cm × 5 cm", "NPK 20:40:20 kg/ha + Sulphur",
              "1 light irrigation at 45 days", "Rust & wilt — Resistant seed & mancozeb"),
            c("fieldpea", "Field Pea", "ಬಟಾಣಿ", "🫛", "#eaf6ea", "Rabi", "1.0 ac", 60, "96.8%", "1.3 t", "healthy",
              "Green Pod Stage", 76, "90–110 days", "Well-drained loamy soil", "6.0–7.5", "12–22°C • Cool",
              "Arkel, Rachna, Azad P-1", "30 cm × 10 cm", "NPK 25:50:25 kg/ha",
              "Irrigate at flowering and pod fill", "Powdery mildew — Wettable sulphur 0.2%")
          ]
        }
      ]
    },
    {
      id: "oilseeds",
      name: "Oilseeds",
      localName: "ಎಣ್ಣೆಕಾಳುಗಳು • Edible & Industrial Oil Crops",
      desc: "Groundnut, Soybean, Sesame, Yellow Mustard, Sunflower & Safflower",
      icon: "🌻",
      iconBg: "#fdf4e1",
      accent: "#d9941e",
      totalAcres: "17.5 Acres",
      subCategories: [
        {
          id: "kharif_oilseeds",
          name: "Kharif Oilseeds",
          localName: "ಮುಂಗಾರು ಎಣ್ಣೆಕಾಳುಗಳು",
          desc: "Groundnut (Peanut), Soybean & Sesame (Til)",
          icon: "🥜",
          iconBg: "#f9efe2",
          accent: "#d9941e",
          crops: [
            c("groundnut", "Groundnut (Peanut)", "ಶೇಂಗಾ", "🥜", "#f9efe2", "Kharif / Rabi", "5.0 ac", 60, "95.8%", "4.8 t", "healthy",
              "Pod Development", 67, "105–120 days", "Well-drained sandy loam", "6.0–7.0", "24–32°C • 500–750 mm",
              "TMV-2, JL-24, GPBD-4, Girnar-4", "30 cm × 10 cm", "NPK 25:50:25 kg/ha + Gypsum 500 kg at pegging",
              "Light irrigation at flowering and pegging for full pods", "Tikka leaf spot & white grub — Seed treatment & neem cake"),
            c("soybean", "Soybean", "ಸೋಯಾಬೀನ್", "🫛", "#eef5e9", "Kharif", "3.5 ac", 61, "96.3%", "3.8 t", "healthy",
              "Pod Filling", 72, "95–110 days", "Well-drained black / clay loam", "6.0–7.0", "22–32°C • 600–850 mm",
              "JS-335, JS-95-60, DSb-21, NRC-37", "45 cm × 5 cm", "Bradyrhizobium + NPK 20:60:40 kg/ha",
              "Mostly Kharif rainfed; drain excess monsoon water", "Girdle beetle & rust — Yellow sticky traps & early spray"),
            c("sesame", "Sesame (Til)", "ಎಳ್ಳು", "⚪", "#f6f3eb", "Kharif / Summer", "1.5 ac", 49, "96.0%", "0.65 t", "healthy",
              "Capsule Fill", 75, "80–95 days", "Light sandy loam", "5.5–7.5", "25–35°C • Warm dry",
              "DS-5, T-78, GT-10", "30 cm × 15 cm", "NPK 40:20:20 kg/ha",
              "Sensitive to waterlogging; light irrigation only", "Phyllody & leaf roller — Uproot infected plants early")
          ]
        },
        {
          id: "rabi_oilseeds",
          name: "Rabi & Transitional Oilseeds",
          localName: "ಹಿಂಗಾರು ಎಣ್ಣೆಕಾಳುಗಳು",
          desc: "Yellow Mustard, Sunflower & Safflower (Kusube)",
          icon: "🌻",
          iconBg: "#fef6db",
          accent: "#e0a43b",
          crops: [
            c("mustard", "Yellow Mustard", "ಸಾಸಿವೆ", "🌼", "#fdf4e1", "Rabi", "4.0 ac", 41, "91.5%", "2.9 t", "attention",
              "Pod Formation", 54, "110–130 days", "Sandy loam to clay loam", "6.0–7.5", "14–25°C • Cool dry",
              "RH-749, Pusa Bold, Kranti, Varuna", "45 cm × 15 cm", "NPK 80:40:40 kg/ha + Sulphur 40 kg",
              "Terrace East C1 at 41% — run 45-min drip cycle at 6:30 PM", "Mustard aphid — Yellow sticky traps & imidacloprid if threshold crossed"),
            c("sunflower", "Sunflower", "ಸೂರ್ಯಕಾಂತಿ", "🌻", "#fef6db", "Kharif / Rabi / Zaid", "3.0 ac", 62, "97.1%", "2.4 t", "healthy",
              "Peak Flowering", 58, "90–105 days", "Deep neutral loam / black soil", "6.5–7.8", "20–30°C • Sunny",
              "KBSH-44, KBSH-53, Morden, DRSH-1", "60 cm × 30 cm", "NPK 60:75:60 kg/ha + Boron spray",
              "Irrigate at star-bud, flowering, and seed-filling stages", "Head borer & alternaria — Keep bee hives safe; avoid spray at bloom"),
            c("safflower", "Safflower (Kusube)", "ಕುಸುಬೆ", "🧡", "#faefe3", "Rabi", "1.5 ac", 48, "96.6%", "1.1 t", "healthy",
              "Capitulum Fill", 73, "120–135 days", "Deep moisture-retentive black soil", "6.0–8.0", "15–26°C • Dryland",
              "A-1 (Annigeri-1), Bhima, PBNS-12", "45 cm × 20 cm", "NPK 40:40:20 kg/ha",
              "Deep-rooted dryland crop; 1 protective irrigation optional", "Safflower aphid — Early sowing & dimethoate if severe")
          ]
        }
      ]
    },
    {
      id: "commercial",
      name: "Commercial & Cash Crops",
      localName: "ವಾಣಿಜ್ಯ ಬೆಳೆಗಳು • Sugar, Fibre, Beverage & Industrial",
      desc: "Sugarcane, Cotton, Jute, Tea, Rubber & Tobacco",
      icon: "🎋",
      iconBg: "#e9f2ee",
      accent: "#194730",
      totalAcres: "18.2 Acres",
      subCategories: [
        {
          id: "sugar_fibre",
          name: "Sugar & Fibre Crops",
          localName: "ಕಬ್ಬು ಮತ್ತು ನಾರು ಬೆಳೆಗಳು",
          desc: "Sugarcane, Cotton & Jute",
          icon: "🎋",
          iconBg: "#e6f4ec",
          accent: "#2e8b57",
          crops: [
            c("sugarcane", "Sugarcane", "ಕಬ್ಬು", "🎋", "#e6f4ec", "Perennial (12 mo)", "7.0 ac", 73, "97.5%", "295 t", "healthy",
              "Grand Growth", 69, "11–14 months", "Deep fertile loamy / black soil", "6.5–7.5", "24–34°C • 1,200–1,600 mm",
              "Co-86032, Co-0238, CoM-0265, VCF-0517", "120 cm paired-row drip", "NPK 250:100:125 kg/ha + Trash mulching",
              "Subsurface drip saves 45% water; taper before harvest for sucrose", "Early shoot borer & red rot — Trash mulch & healthy setts"),
            c("cotton", "Cotton", "ಹತ್ತಿ", "☁️", "#f2f5f7", "Kharif", "5.2 ac", 59, "95.2%", "4.9 t", "healthy",
              "Boll Opening", 82, "150–180 days", "Deep black cotton soil (Regur)", "6.5–8.0", "24–35°C • 600–900 mm",
              "DCH-32, MCU-5, Bt Cotton hybrids, Jayadhar", "90 cm × 60 cm", "NPK 100:50:50 kg/ha + Magnesium spray",
              "Moisture stress avoided at square/boll stage; dry harvest window", "Pink bollworm & whitefly — Pheromone traps & trap crops"),
            c("jute", "Jute", "ಸೆಣಬು", "🧵", "#f1f0e8", "Kharif", "1.5 ac", 76, "96.0%", "2.3 t", "healthy",
              "Fibre Maturity", 74, "120–135 days", "River alluvial silt loam", "6.0–7.2", "25–35°C • 1,500+ mm",
              "JRO-524 (Navin), JRO-8432, JBC-5", "30 cm × 7 cm", "NPK 60:30:30 kg/ha",
              "Warm humid monsoon + clean water tank for retting", "Stem weevil & semilooper — Timely thinning & neem")
          ]
        },
        {
          id: "beverage_industrial",
          name: "Beverage & Industrial Crops",
          localName: "ಪಾನೀಯ ಮತ್ತು ಕೈಗಾರಿಕಾ ಬೆಳೆಗಳು",
          desc: "Tea, Natural Rubber & Tobacco",
          icon: "🍵",
          iconBg: "#eaf2eb",
          accent: "#1f5a3a",
          crops: [
            c("tea", "Tea", "ಚಹಾ", "🍵", "#eaf2eb", "Perennial", "2.0 ac", 72, "97.9%", "2.6 t", "healthy",
              "Two-Leaves-and-Bud", 78, "Perennial (7–10d plucking)", "Deep acidic hill loam", "4.5–5.5", "16–26°C • 2,000+ mm",
              "Assam, Darjeeling, Nilgiri UPASI-9", "105 cm × 60 cm contour", "NPK 120:40:120 kg/ha + Zinc",
              "Sloping drainage essential; misting during dry months", "Blister blight & red spider mite — Shade balance & copper"),
            c("rubber", "Natural Rubber", "ರಬ್ಬರ್", "🪵", "#eef1ed", "Perennial", "1.5 ac", 69, "97.2%", "1.4 t latex", "healthy",
              "Active Tapping", 75, "Perennial (25–30 yr life)", "Deep acidic laterite", "4.5–6.0", "24–32°C • 2,000+ mm",
              "RRII-105, RRII-414, RRIM-600", "4.9m × 4.9m", "NPK 30:30:30 kg/ha + Cover crop",
              "Rainfed humid tropics; rain-guard polythene on tapping panel", "Abnormal leaf fall — Pre-monsoon Bordeaux spray"),
            c("tobacco", "FCV Tobacco", "ತಂಬಾಕು", "🍂", "#f4efe7", "Kharif / Rabi", "1.0 ac", 54, "95.5%", "0.95 t", "healthy",
              "Leaf Curing", 83, "120–135 days", "Light sandy loam (FCV)", "5.5–6.5", "20–30°C • 500–750 mm",
              "K-326, Kanchan, Bhavya (Hunsur FCV)", "90 cm × 60 cm", "Low-chloride NPK 40:60:80 kg/ha",
              "Controlled light irrigation; avoid excess nitrogen late", "Aphids & black shank — Crop rotation & ridge drainage")
          ]
        }
      ]
    },
    {
      id: "zaid_fodder",
      name: "Zaid Summer & Fodder",
      localName: "ಬೇಸಿಗೆ ಮತ್ತು ಮೇವಿನ ಬೆಳೆಗಳು",
      desc: "Summer Melons/Cucurbits & Dairy Fodder Crops (Napier, Berseem, Lucerne)",
      icon: "🍉",
      iconBg: "#fdeeee",
      accent: "#3a9461",
      totalAcres: "9.5 Acres",
      subCategories: [
        {
          id: "zaid_summer",
          name: "Zaid Summer Crops",
          localName: "ಜೈದ್ ಬೇಸಿಗೆ ಬೆಳೆಗಳು",
          desc: "Watermelon, Muskmelon & Cucumber / Gourds",
          icon: "🍉",
          iconBg: "#fdeeee",
          accent: "#d14758",
          crops: [
            c("watermelon", "Watermelon", "ಕಲ್ಲಂಗಡಿ", "🍉", "#fdeeee", "Zaid (Summer)", "2.0 ac", 65, "96.8%", "24.0 t", "healthy",
              "Sugar Ripening", 81, "75–90 days", "Riverbed sandy / light loam", "6.0–7.0", "26–36°C • Dry sunny",
              "Sugar Baby, Arka Manik, Kiran, Melody", "2.0m × 0.6m silver mulch", "NPK 100:50:60 kg/ha + Boron",
              "Daily drip; cut back water 7 days before picking for sweetness", "Fruit fly & powdery mildew — Cue-lure traps & mulch"),
            c("muskmelon", "Muskmelon", "ಖರ್ಬೂಜ", "🍈", "#fdf3e2", "Zaid (Summer)", "1.2 ac", 62, "96.4%", "11.5 t", "healthy",
              "Netting Stage", 77, "75–85 days", "Warm sandy loam", "6.0–7.0", "25–35°C • Sunny",
              "Hara Madhu, Pusa Madhuras, Arka Jeet", "1.5m × 0.6m", "NPK 80:50:50 kg/ha",
              "Drip irrigation at root zone; keep vines dry", "Red pumpkin beetle & downy mildew — Neem dust"),
            c("cucumber", "Cucumber & Gourds", "ಸೌತೆಕಾಯಿ / ಹಾಗಲಕಾಯಿ", "🥒", "#eaf6eb", "Zaid / Kharif", "1.3 ac", 66, "97.0%", "14.8 t", "healthy",
              "Vine Picking", 73, "55–70 days", "Loamy soil with trellis", "6.0–7.0", "22–32°C • Warm",
              "Poinsett, Pusa Uday (Cucumber); Arka Harit (Bitter Gourd)", "1.5m × 0.5m trellis", "NPK 80:40:40 kg/ha",
              "Frequent light drip every 2–3 days for tender fruits", "Fruit fly — Pheromone bottle traps & trellising")
          ]
        },
        {
          id: "fodder_crops",
          name: "Fodder & Forage Crops",
          localName: "ಮೇವಿನ ಬೆಳೆಗಳು (Livestock Feed)",
          desc: "Hybrid Napier Grass, Fodder Sorghum & Berseem / Lucerne",
          icon: "🌱",
          iconBg: "#e6f5eb",
          accent: "#2e8b57",
          crops: [
            c("napier", "Hybrid Napier Grass", "ನೇಪಿಯರ್ ಹುಲ್ಲು", "🌿", "#e6f5eb", "Perennial", "2.2 ac", 70, "98.4%", "145 t/yr", "healthy",
              "Cut Every 45 Days", 76, "Perennial (6–8 cuts/yr)", "All fertile loamy soils", "6.0–7.5", "22–36°C • Irrigated",
              "CO-4, CO-5, DHN-6 (Sampoorna)", "90 cm × 60 cm stem slips", "FYM 25 t/ha + 50 kg N after each cut",
              "Irrigate every 10–12 days for lush green dairy fodder", "Virtually pest-free; cut at 15 cm above ground"),
            c("fodder_sorghum", "Fodder Sorghum & Cowpea", "ಮೇವಿನ ಜೋಳ ಮತ್ತು ಅಲಸಂದೆ", "🌾", "#eef5e8", "Kharif / Zaid", "1.5 ac", 59, "97.1%", "38 t", "healthy",
              "50% Flowering Cut", 72, "60–65 days", "Red & medium black loam", "6.0–7.5", "24–35°C • Fast growth",
              "MP Chari, COFS-29, Bundel Lobia-1", "30 cm row intercrop", "NPK 60:30:20 kg/ha",
              "2–3 light irrigations; harvest after 50% bloom (safe HCN)", "Shoot fly — Timely sowing"),
            c("berseem", "Berseem & Lucerne", "ಬರ್ಸೀಮ್ / ಕುದುರೆ ಮೆಂತೆ", "🍀", "#e7f5ea", "Rabi / Perennial", "1.3 ac", 64, "97.6%", "46 t", "healthy",
              "4th Green Cut", 74, "5–6 cuts (Nov–Apr)", "Well-drained loamy soil", "6.5–7.8", "14–26°C • Cool Rabi",
              "Wardan, Mescavi (Berseem); Anand-2, RL-88 (Lucerne)", "25 cm rows", "Rhizobium + NPK 20:60:40 kg/ha",
              "Light irrigation immediately after each harvest cut", "Dodder weed (Cuscuta) — Clean certified seed")
          ]
        }
      ]
    },
    {
      id: "protected_polyhouse",
      name: "Polyhouse & Protected",
      localName: "ಪಾಲಿಹೌಸ್ ಮತ್ತು ಸಂರಕ್ಷಿತ ಕೃಷಿ • UV Climate & VPD",
      desc: "High-value climate-controlled Capsicum, English Cucumber, Cherry Tomato, Gerbera & Dutch Rose",
      icon: "🏡",
      iconBg: "#e6f5ee",
      accent: "#1d7a4f",
      totalAcres: "2.5 Acres (10,000 m²)",
      subCategories: [
        {
          id: "poly_vegetables",
          name: "Polyhouse Vegetables",
          localName: "ಪಾಲಿಹೌಸ್ ತರಕಾರಿಗಳು",
          desc: "Coloured Capsicum, Parthenocarpic Cucumber & Cherry Tomato",
          icon: "🫑",
          iconBg: "#fdf3e2",
          accent: "#d97706",
          crops: [
            c("poly_capsicum", "Coloured Bell Pepper", "ಬಣ್ಣದ ಕ್ಯಾಪ್ಸಿಕಂ (ಪಾಲಿಹೌಸ್)", "🫑", "#fdf3e2", "Perennial (8–10 mo)", "4,000 m²", 68, "98.1%", "36 t", "healthy",
              "Fruiting Flush 3 (VPD 0.95 kPa)", 74, "8–10 months", "Red sandy loam raised beds + coco-peat mulch", "6.0–6.8", "Day 25–30°C / Night 18–20°C • RH 50–70%",
              "Indra, Bomby (Red), Orobelle (Yellow), Bachata", "75–90 cm × 45 cm double-row trellis", "19:19:19 + 13:0:45 + Ca(NO₃)₂ fertigation",
              "Automated pulse drip 4–6 times/day + overhead foggers", "Thrips, mites & powdery mildew — Yellow sticky traps & neem"),
            c("poly_cucumber", "English Cucumber", "ಇಂಗ್ಲಿಷ್ ಸೌತೆಕಾಯಿ (ಬೀಜರಹಿತ)", "🥒", "#e6f5eb", "2 Cycles / Yr", "3,000 m²", 72, "97.6%", "42 t", "healthy",
              "Daily Harvest (VPD 0.85 kPa)", 79, "105–120 days", "Sterilized raised beds with plastic mulch", "6.0–6.8", "Day 22–28°C / Night 17–19°C • RH 70–85%",
              "Kian, Hilton, Kafka (Parthenocarpic)", "100 cm × 35 cm vertical V-cordon", "High-K fertigation 12:6:36 + MgSO₄",
              "Frequent light drip; maintain 75% RH to prevent bitterness", "Downy mildew & whitefly — Insect-proof 40-mesh net"),
            c("cherry_tomato", "Polyhouse Cherry Tomato", "ಚೆರ್ರಿ ಟೊಮ್ಯಾಟೊ", "🍅", "#fdeeee", "Perennial (8 mo)", "1,500 m²", 65, "97.2%", "18 t", "healthy",
              "Truss Ripening", 68, "7–9 months", "Cocopeat grow-bags or raised loam beds", "5.8–6.5", "Day 22–27°C / Night 16–19°C • RH 60–70%",
              "Sheeja, Summer Sun, Arka Rakshak Cherry", "80 cm × 40 cm single-stem twine", "Water-soluble NPK + Calcium Nitrate + Boron",
              "EC 2.2 mS/cm drip fertigation every 2 hours", "Tuta absoluta & leaf curl — Pheromone traps")
          ]
        },
        {
          id: "poly_floriculture",
          name: "Polyhouse Cut Flowers",
          localName: "ಪಾಲಿಹೌಸ್ ಕಟ್ ಹೂವುಗಳು",
          desc: "Tissue-culture Gerbera & Export-grade Dutch Rose",
          icon: "🌺",
          iconBg: "#fdecf4",
          accent: "#c0396b",
          crops: [
            c("gerbera", "Gerbera (Tissue Culture)", "ಜರ್ಬೆರಾ ಹೂವು", "🌼", "#fdf3e2", "Perennial (2–3 yr)", "1,000 m²", 66, "98.0%", "280 stems/m²", "healthy",
              "Peak Stem Harvest", 72, "24–36 months", "Porous red loam + cocopeat + rice husk", "5.5–6.2", "Day 22–25°C / Night 12–15°C • RH 60–75%",
              "Stanza, Dana Ellen, Rosalin, Balance", "40 cm × 30 cm (crown above soil line)", "NPK 15:10:30 + Chelated Fe & Ca",
              "Keep foliage dry; drip only at root zone (VPD 0.9 kPa)", "Crown rot (Phytophthora) & Botrytis — Proper ventilation"),
            c("dutch_rose", "Dutch Rose (Polyhouse)", "ಡಚ್ ಗುಲಾಬಿ", "🌹", "#fdeeee", "Perennial (5 yr)", "500 m²", 64, "96.5%", "190 stems/m²", "healthy",
              "Bud Elongation", 69, "4–5 years", "Well-drained loamy raised beds", "5.8–6.5", "Day 24–28°C / Night 15–18°C • RH 65–70%",
              "Top Secret, Taj Mahal, Avalanche, Gold Strike", "40 cm × 15 cm bending system", "Balanced NPK + Micronutrients weekly",
              "Pulse drip 3 times/day; cooling pad at >30°C", "Red spider mites & powdery mildew — Sulphur vaporizer")
          ]
        }
      ]
    },
    {
      id: "vertical_hydroponics",
      name: "Vertical & Hydroponics",
      localName: "ಲಂಬ ಕೃಷಿ ಮತ್ತು ಹೈಡ್ರೋಪೋನಿಕ್ಸ್ • NFT / Aeroponic",
      desc: "Soil-less multi-tier NFT channels, aeroponic towers, microgreens & precision EC/pH nutrition",
      icon: "🥬",
      iconBg: "#e3f7ef",
      accent: "#0d9488",
      totalAcres: "4,500 sq.ft (6-Tier Racks)",
      subCategories: [
        {
          id: "nft_leafy",
          name: "NFT Leafy Greens & Herbs",
          localName: "ಎನ್‌ಎಫ್‌ಟಿ ಸೊಪ್ಪು ಮತ್ತು ಗಿಡಮೂಲಿಕೆಗಳು",
          desc: "Nutrient Film Technique Lettuce, Basil & Baby Spinach",
          icon: "🥬",
          iconBg: "#e3f7ef",
          accent: "#0d9488",
          crops: [
            c("hydro_lettuce", "NFT Butterhead & Romaine Lettuce", "ಹೈಡ್ರೋಪೋನಿಕ್ ಲೆಟ್ಯೂಸ್", "🥬", "#e3f7ef", "Year-Round (Indoor)", "1,800 sq.ft", 92, "99.1%", "1.4 t/mo", "healthy",
              "Day 24 Maturity (EC 1.1 mS/cm)", 82, "30–35 days", "Soil-less NFT Channel (1–2 L/min flow)", "5.5–6.2 (Target 5.8)", "Water 18–22°C • Air 20–24°C • PPFD 220",
              "Rex Butterhead, Parris Island Romaine, Lollo Rosso", "20 cm × 20 cm net cups", "Masterblend A+B (EC 0.8–1.4 / 400–700 PPM)",
              "Continuous thin nutrient film; RO water blend", "Tip-burn (Ca) & Pythium — Keep water <22°C & airflow steady"),
            c("hydro_basil", "Genovese Sweet Basil", "ಸಿಹಿ ತುಳಸಿ (ಹೈಡ್ರೋಪೋನಿಕ್)", "🌿", "#e7f6ea", "Year-Round (Indoor)", "900 sq.ft", 90, "98.6%", "620 kg/mo", "healthy",
              "Multiple Canopy Cuts", 75, "35–45 days", "NFT / Deep Water Culture (DWC)", "4.5–6.5 (Target 5.5)", "Air 22–27°C • Water 20–23°C • 16h LED",
              "Genovese, Italian Large Leaf, Thai Basil", "20 cm net pots (early top prune)", "EC 1.0–1.6 mS/cm (500–800 PPM 500-scale)",
              "Recirculating reservoir; adjust pH daily", "Downy mildew — Avoid excess EC & maintain 55% RH")
          ]
        },
        {
          id: "aeroponic_micro",
          name: "Microgreens & Hydro Berries",
          localName: "ಮೈಕ್ರೋಗ್ರೀನ್ಸ್ ಮತ್ತು ಸ್ಟ್ರಾಬೆರಿ ಟವರ್",
          desc: "7–14 Day Vertical Microgreens & Tower Strawberries",
          icon: "🍓",
          iconBg: "#fdecf4",
          accent: "#db2777",
          crops: [
            c("microgreens", "Vertical Tray Microgreens", "ಲಂಬ ಟ್ರೇ ಮೈಕ್ರೋಗ್ರೀನ್ಸ್", "🌱", "#e7f6ea", "Year-Round (7–14d)", "800 sq.ft", 88, "99.4%", "480 kg/mo", "healthy",
              "Day 9 Harvest Ready", 89, "7–14 days", "Coco-coir / hemp mat recirculating trays", "5.5–6.5 (Target 6.0)", "20–24°C • RH 50–60% • 14h LED",
              "Radish Pink, Sunflower Black, Broccoli, Mustard", "High-density seeded 10×20 trays", "Mild EC 0.4–0.8 mS/cm (200–400 PPM)",
              "Bottom flood ebb-and-flow twice daily", "Damping off — UV-sterilized trays & fan circulation"),
            c("hydro_strawberry", "Hydroponic Vertical Strawberry", "ಲಂಬ ಹೈಡ್ರೋಪೋನಿಕ್ ಸ್ಟ್ರಾಬೆರಿ", "🍓", "#fdeeee", "Perennial (Indoor/Poly)", "1,000 sq.ft", 84, "97.4%", "750 kg/cycle", "healthy",
              "Fruiting Phase (EC 2.0)", 71, "90–120 days", "Vertical sloped gutters / coco-perlite slabs", "5.5–6.2 (Target 5.8)", "Day 20–24°C / Night 12–15°C • PPFD 350",
              "Winter Dawn, Camarosa, Albion (Day-neutral)", "25 cm vertical tower pockets", "Veg EC 1.2–1.6 → Fruit EC 1.8–2.4 mS/cm (high K & Ca)",
              "Pulse drip with 15% runoff drainage; zero crown rot", "Spider mites & Botrytis — Bee/vibrator pollination")
          ]
        }
      ]
    },
    {
      id: "dairy_livestock",
      name: "Dairy Farm & Silage",
      localName: "ಹೈನುಗಾರಿಕೆ, ದೇಸಿ ಹಸುಗಳು ಮತ್ತು ಸೈಲೇಜ್ ಮೇವು",
      itemType: "mixed",
      desc: "Indigenous & crossbred dairy breeds (typical milk ranges, feed & care) paired with green fodder crops.",
      icon: "🐄",
      iconBg: "#fdf6df",
      accent: "#b77b16",
      totalAcres: "7 Dairy Breeds + 2 Fodder Crops",
      subCategories: [
        {
          id: "dairy_breeds",
          name: "Dairy Breeds",
          localName: "ಹಾಲಿನ ಹಸು ಮತ್ತು ಎಮ್ಮೆ ತಳಿಗಳು",
          itemType: "animal",
          desc: "Gir, Hallikar, Amrit Mahal, Malnad Gidda, HF Cross, Jersey Cross & Murrah Buffalo (typical ranges, vary by care).",
          icon: "🐄",
          iconBg: "#fdf6df",
          accent: "#b77b16",
          crops: [
            Object.assign(
              c("gir_cow", "Gir Cow", "ಗಿರ್ ಹಸು", "🐄", "#fdf0de", "Year-Round", "Native A2", 0, "—", "6–10 L/day", "healthy",
                "Lactation guide (typical)", 70, "8–10 months lactation",
                "Loose housing with dry floor & shaded yard", "Fat 4.5–5.0% • SNF 8.5–9.0%", "20–36°C • Heat tolerant breed",
                "Pure Gir (Gujarat heritage zebu; well-suited across India)",
                "50–60 sq.ft covered shed + open paddock per cow",
                "20–25 kg green fodder + 4–5 kg dry straw + 2–4 kg concentrate (varies by yield)",
                "50–70 L clean drinking water/day + mineral mixture",
                "Deworming as advised by vet; annual FMD/HS/BQ vaccination & clean udder wash",
                "Calm, heat-tolerant indigenous dairy breed producing A2 milk. Typical yield is 6–10 L/day (varies by care, feed, and lactation stage)."),
              { itemType: "animal", milkRange: "6–10 L/day (typical, varies by care)", fatSnf: "Fat 4.5–5.0% • SNF 8.5–9.0%", breedOrigin: "Gujarat (Indigenous Zebu)", useType: "Dairy (A2 Milk)" }
            ),
            Object.assign(
              c("hallikar", "Hallikar Cow", "ಹಳ್ಳಿಕಾರ್ ಹಸು", "🐂", "#f7f1e3", "Year-Round", "Karnataka Native", 0, "—", "3–5 L/day", "healthy",
                "Dual-purpose guide (typical)", 65, "7–9 months lactation",
                "Simple ventilated dry shed with grazing yard", "Fat 4.5–5.0% • SNF 8.4–8.8%", "20–38°C • Very hardy & drought-tolerant",
                "Hallikar (Old Mysore / Southern Karnataka native)",
                "45–55 sq.ft covered shelter + daily exercise / grazing",
                "12–18 kg green fodder + dry ragi/paddy straw + 1–2 kg concentrate & mineral mix",
                "35–50 L clean drinking water/day",
                "Low maintenance; regular tick check, deworming & FMD/HS/BQ vaccines per vet",
                "Famous native Karnataka draught breed known for endurance and hardy health. Typical milk yield is 3–5 L/day (varies by care and feed)."),
              { itemType: "animal", milkRange: "3–5 L/day (typical, varies by care)", fatSnf: "Fat 4.5–5.0% • SNF 8.4–8.8%", breedOrigin: "Karnataka (Old Mysore)", useType: "Dual-purpose / Draught" }
            ),
            Object.assign(
              c("amrit_mahal", "Amrit Mahal Cow", "ಅಮೃತ್ ಮಹಲ್ ಹಸು", "🐃", "#f1f0ec", "Year-Round", "Karnataka Native", 0, "—", "2–4 L/day", "healthy",
                "Hardy native guide (typical)", 62, "6–8 months lactation",
                "Dry airy shed + open dryland grazing", "Fat 4.4–4.9% • SNF 8.3–8.7%", "20–38°C • Thrives in semi-arid climates",
                "Amrit Mahal (Chikkamagaluru, Hassan & Chitradurga heritage)",
                "45–55 sq.ft shelter + secure open paddock",
                "12–16 kg green grass/fodder + dry straw + 1–1.5 kg concentrate & mineral mixture",
                "35–45 L clean drinking water/day",
                "Naturally hardy; follow local vet vaccination schedule (FMD, HS, BQ) & hoof care",
                "Historic Karnataka native cattle prized for strength and disease resilience. Typical milk yield is 2–4 L/day (varies by care and grazing)."),
              { itemType: "animal", milkRange: "2–4 L/day (typical, varies by care)", fatSnf: "Fat 4.4–4.9% • SNF 8.3–8.7%", breedOrigin: "Karnataka (Chikkamagaluru / Hassan)", useType: "Draught / Native Dairy" }
            ),
            Object.assign(
              c("malnad_gidda", "Malnad Gidda", "ಮಲೆನಾಡು ಗಿಡ್ಡ", "🐄", "#fdf4e1", "Year-Round", "Western Ghats", 0, "—", "2–3 L/day", "healthy",
                "Hill-adapted A2 guide (typical)", 68, "6–9 months lactation",
                "Dry raised-floor shed with good monsoon drainage", "Fat 4.0–4.6% • SNF 8.2–8.6%", "16–32°C • High monsoon resilience",
                "Pure Malnad Gidda (Shivamogga, Chikkamagaluru, Uttara Kannada)",
                "Compact 35–40 sq.ft shed + open hill grazing",
                "10–14 kg local green grass/fodder + dry straw + small grain/mineral supplement",
                "25–35 L clean drinking water/day",
                "Strong resistance to local pests & rain; keep bedding dry & follow vet vaccines",
                "Compact, hardy Western Ghats native cow adapted to heavy rainfall and hilly grazing. Typical milk yield is 2–3 L/day (varies by care and feed)."),
              { itemType: "animal", milkRange: "2–3 L/day (typical, varies by care)", fatSnf: "Fat 4.0–4.6% • SNF 8.2–8.6%", breedOrigin: "Western Ghats, Karnataka", useType: "Indigenous A2 Dairy" }
            ),
            Object.assign(
              c("hf_cross", "HF Crossbred Cow", "ಎಚ್‌ಎಫ್ ಕ್ರಾಸ್ ಹಸು", "🥛", "#eef5ff", "Year-Round", "High Yield", 0, "—", "12–20 L/day", "attention",
                "High-yield care (typical)", 76, "9–10 months lactation",
                "Well-ventilated shed with rubber mats, fans & shade", "Fat 3.5–4.0% • SNF 8.4–8.7%", "16–28°C • Needs cooling above 30°C",
                "Holstein-Friesian crossbred with hardy Indian breeds",
                "65–75 sq.ft covered area + cool airflow & clean milking bay",
                "25–35 kg green fodder + 5–6 kg dry fodder + balanced concentrate (per milk yield)",
                "75–100 L cool clean drinking water/day",
                "Watch for heat stress & mastitis — clean udder before/after milking, CMT checks & vet vaccines",
                "High-volume dairy crossbred suited for farms with reliable green fodder and cooling. Typical milk yield is 12–20 L/day (varies by care and nutrition)."),
              { itemType: "animal", milkRange: "12–20 L/day (typical, varies by care)", fatSnf: "Fat 3.5–4.0% • SNF 8.4–8.7%", breedOrigin: "Crossbred (Holstein-Friesian × Indian)", useType: "Commercial High-Volume Dairy" }
            ),
            Object.assign(
              c("jersey_cross", "Jersey Crossbred Cow", "ಜರ್ಸಿ ಕ್ರಾಸ್ ಹಸು", "🐄", "#fdf6e8", "Year-Round", "Balanced Dairy", 0, "—", "10–15 L/day", "healthy",
                "Balanced fat & yield (typical)", 74, "9–10 months lactation",
                "Shaded airy shed with non-slip flooring", "Fat 4.2–4.8% • SNF 8.6–9.0%", "18–30°C • Better heat tolerance than pure HF",
                "Jersey crossbred with indigenous Indian cattle",
                "55–65 sq.ft covered shed + dry resting space",
                "22–28 kg green fodder + 4–5 kg dry straw + balanced concentrate & minerals",
                "60–80 L clean drinking water/day",
                "Good udder hygiene, deworming, tick control & annual FMD/HS/BQ vaccines",
                "Popular medium-sized crossbred producing rich milk with lower feed needs than HF cross. Typical milk yield is 10–15 L/day (varies by care and feed)."),
              { itemType: "animal", milkRange: "10–15 L/day (typical, varies by care)", fatSnf: "Fat 4.2–4.8% • SNF 8.6–9.0%", breedOrigin: "Crossbred (Jersey × Indian)", useType: "High-Fat Crossbred Dairy" }
            ),
            Object.assign(
              c("murrah_buffalo", "Murrah Buffalo", "ಮುರ್ರಾ ಎಮ್ಮೆ", "🐃", "#eceff3", "Year-Round", "High-Fat Buffalo", 0, "—", "8–12 L/day", "healthy",
                "High-fat lactation (typical)", 75, "9–10 months lactation",
                "Shaded shed with cooling sprinkler or clean wallow", "Fat 6.5–7.5% • SNF 9.0–9.5%", "18–34°C • Needs cooling water in summer",
                "Murrah (Haryana/Punjab line; raised across India)",
                "70–80 sq.ft shed + access to clean bathing/sprinkler area",
                "25–30 kg green fodder + 5–6 kg dry straw + oilseed cake & mineral mix",
                "80–100 L drinking water/day + daily cooling wash",
                "Priority HS & FMD vaccines, deworming & mastitis hygiene",
                "Widely reared dairy buffalo valued for thick, high-fat milk. Typical milk yield is 8–12 L/day (varies by care, cooling, and nutrition)."),
              { itemType: "animal", milkRange: "8–12 L/day (typical, varies by care)", fatSnf: "Fat 6.5–7.5% • SNF 9.0–9.5%", breedOrigin: "Haryana / North India", useType: "High-Fat Buffalo Dairy" }
            )
          ]
        },
        {
          id: "green_fodder",
          name: "Dairy Silage & Hydroponic Fodder",
          localName: "ಡೈರಿ ಮೇವು ಮತ್ತು ಹೈಡ್ರೋಪೋನಿಕ್ ಮೇವಿನ ಹುಲ್ಲು",
          desc: "CO-4 Super Napier & 7-Day Hydroponic Maize Fodder crops for steady dairy nutrition.",
          icon: "🌾",
          iconBg: "#e6f5eb",
          accent: "#2e8b57",
          crops: [
            c("co4_super_napier", "CO-4 & Super Napier Silage", "ಸೂಪರ್ ನೇಪಿಯರ್ ಮೇವು", "🌾", "#e6f5eb", "Perennial (6–8 cuts)", "Fodder", 70, "—", "Varies by soil", "healthy",
              "45–60 Day Cut Cycle", 75, "Perennial", "Fertile irrigated loamy paddock", "6.0–7.5", "22–36°C • Irrigated every 10–15d",
              "CO-4, Super Napier Pakchong-1", "90 cm × 60 cm stem cuttings", "Farmyard compost + balanced N after each cut",
              "Irrigate every 10–12 days in dry weather; chaff before feeding", "Generally hardy; cut at right height for tender protein-rich stalks",
              "High-biomass perennial green fodder grass suited for dairy farms. Actual tonnage varies by irrigation, soil fertility, and harvest timing."),
            c("hydro_fodder", "7-Day Hydroponic Maize Fodder", "7-ದಿನದ ಹೈಡ್ರೋಪೋನಿಕ್ ಜೋಳದ ಮೇವು", "🌱", "#e3f7ef", "Year-Round (7d)", "Indoor", 88, "—", "Varies by trays", "healthy",
              "7-Day Sprout Cycle", 80, "7-day indoor cycle", "Food-grade shallow trays on ventilated rack", "6.0–6.5", "22–26°C • Good airflow to avoid mold",
              "Clean yellow maize / sweet corn seed", "Even single-layer soaked seed per tray", "Clean water misting (no synthetic NPK needed)",
              "Light timed misting; ensure excess water drains cleanly", "Watch for mold — sanitize trays between cycles & keep air moving",
              "Fast indoor green-fodder supplement when outdoor pasture is scarce. Good hygiene and drainage are key to prevent fungal growth.")
          ]
        }
      ]
    },
    {
      id: "robotics_agri",
      name: "Robotics & Farm Sensors",
      localName: "ಕೃಷಿ ರೋಬೋಟಿಕ್ಸ್ ಮತ್ತು ಸೆನ್ಸರ್‌ಗಳು",
      itemType: "machine",
      desc: "Planned and prototype farm automation: weeding rover, TVSD rice transplanter (coming 2 Sep 2027), LoRa water sensor, spraying & seed drones.",
      icon: "🤖",
      iconBg: "#e9effb",
      accent: "#2563eb",
      totalAcres: "Prototypes & Planned Units",
      subCategories: [
        {
          id: "field_rovers",
          name: "Field Rovers",
          localName: "ಕ್ಷೇತ್ರ ರೋವರ್ ಮತ್ತು ಯಂತ್ರಗಳು",
          itemType: "machine",
          desc: "Weeding rover, TVSD rice transplanter (coming 2 September 2027), LoRa water sensor & field sprayer rover.",
          icon: "🤖",
          iconBg: "#e9effb",
          accent: "#2563eb",
          crops: [
            Object.assign(
              c("paddy_robot", "Weeding Rover", "ಕಳೆ ತೆಗೆಯುವ ರೋವರ್", "🤖", "#e9effb", "Prototype", "Concept", 0, "—", "Field testing pending", "healthy",
                "In development (prototype)", 35, "Seasonal weeding",
                "Designed for row-planted paddy and vegetable beds", "Design goal: sealed body", "Field speed & runtime depend on soil/mud conditions",
                "Modular inter-row mechanical weeder concept", "Fits standard row spacing (adjustable frame goal)", "Rechargeable battery electric drive concept",
                "Reduces manual bending during peak weeding; real savings to be measured in trials",
                "Keep blades guarded; stop immediately if row obstacle is detected",
                "Compact battery-powered rover designed to loosen soil and remove weeds between crop rows. Currently in development — no field performance claims published yet."),
              { itemType: "machine", statusLabel: "Prototype / In development", powerSpec: "Electric battery concept", useCase: "Inter-row weeding (paddy & vegetables)", timeline: "Pilot trials planned" }
            ),
            Object.assign(
              c("tvsd_transplanter", "TVSD Rice Transplanter", "ಟಿವಿಎಸ್‌ಡಿ ಭತ್ತ ನಾಟಿ ಯಂತ್ರ", "🌾", "#e6f4ec", "Coming Sep 2027", "Planned", 0, "—", "Coming 2 Sep 2027", "healthy",
                "Coming 2 September 2027", 45, "Kharif / Rabi transplanting",
                "Flooded puddled paddy fields (variable depth)", "Design stage", "Any speed/coverage figures are computer simulation only",
                "TVSD automated paddy transplanter architecture", "Uniform row & hill spacing goal", "Under active engineering & simulation testing",
                "Built to help farmers cope with planting-season labour shortages",
                "Safety shutoff and mud-traction checks planned before field demos",
                "Upcoming automated rice transplanter targeting uniform seedling placement during busy planting windows. Target date: 2 September 2027. Any speed or spacing numbers are from computer simulation only."),
              { itemType: "machine", statusLabel: "Coming 2 September 2027", powerSpec: "Engineering & simulation stage", useCase: "Uniform paddy seedling transplanting", timeline: "Coming 2 September 2027 (simulation data only)" }
            ),
            Object.assign(
              c("lora_water_sensor", "LoRa Water Sensor", "ಲೋರಾ ನೀರಿನ ಮಟ್ಟದ ಸೆನ್ಸರ್", "📡", "#e8f6fb", "Pilot Design", "Sensor Node", 0, "—", "Pilot stage", "healthy",
                "Pilot hardware design", 55, "Continuous monitoring",
                "Paddy bunds, irrigation channels & root-zone soil", "Outdoor enclosure goal", "Long-range low-power radio (LoRa) link to gateway",
                "Solar-assisted water-level & soil moisture sensor node", "Single node per plot or water gate", "Low-power battery + small solar panel goal",
                "Helps farmers check paddy standing water remotely before switching pumps",
                "Check sensor probe for mud buildup & clean solar top periodically",
                "Low-power field sensor node designed to monitor paddy water depth and soil moisture over LoRa radio. Currently a pilot design — actual range and battery life depend on terrain and canopy."),
              { itemType: "machine", statusLabel: "Pilot design", powerSpec: "Low-power battery / solar goal", useCase: "Paddy water depth & soil moisture alerts", timeline: "Field pilot preparation" }
            ),
            Object.assign(
              c("sprayer_rover", "Field Sprayer Rover", "ಕ್ಷೇತ್ರ ಸಿಂಪಡಣೆ ರೋವರ್", "🦾", "#eef3ff", "Concept", "Concept", 0, "—", "Testing pending", "healthy",
                "Design concept", 25, "Year-round crops",
                "Orchards, plantations & wide vegetable beds", "Weather-resistant frame goal", "Coverage depends on nozzle size, terrain & wind",
                "Ground-based targeted nozzle sprayer rover", "Designed to travel between standard farm rows", "Electric drive with detachable spray tank concept",
                "Aims to reduce operator exposure during crop spraying",
                "Always wear protective gear when mixing inputs and follow label dosage",
                "Ground rover concept for directed spraying between crop rows. Actual input savings and runtime will only be published after verified field trials."),
              { itemType: "machine", statusLabel: "Concept stage", powerSpec: "Electric drive + detachable tank", useCase: "Directed row-crop / orchard spraying", timeline: "R&D concept" }
            )
          ]
        },
        {
          id: "agri_drones",
          name: "Agri Drones",
          localName: "ಕೃಷಿ ಡ್ರೋನ್‌ಗಳು",
          itemType: "machine",
          desc: "Spraying drone, seed broadcasting drone & crop survey drone (subject to DGCA rules and field conditions).",
          icon: "🛸",
          iconBg: "#edf4ff",
          accent: "#0284c7",
          crops: [
            Object.assign(
              c("spray_drone", "Spraying Drone", "ಸಿಂಪಡಣೆ ಡ್ರೋನ್", "🚁", "#e6f6ff", "Seasonal", "Service Plan", 0, "—", "Trial pending", "healthy",
                "Service & pilot planning", 40, "Per-season foliar spray",
                "Paddy, sugarcane, tall trees & difficult terrain", "DGCA rules apply", "Depends on wind speed, battery & tank load",
                "Multi-rotor foliar spraying drone platform", "Follow certified operator flight plan", "Battery-powered; swap packs between sorties",
                "Can help reduce manual exposure in tall or muddy fields",
                "Follow local DGCA rules, safe wind limits, and pesticide label instructions",
                "Agricultural spraying drone concept for fields where tractor or manual spraying is difficult. Exact water/time figures vary by crop, weather, and operator setup."),
              { itemType: "machine", statusLabel: "Pilot / Service planning", powerSpec: "Rechargeable flight batteries", useCase: "Foliar spraying on tall or muddy crops", timeline: "Pending certified pilot trials" }
            ),
            Object.assign(
              c("seed_drone", "Seed Drone", "ಬೀಜ ಬಿತ್ತನೆ ಡ್ರೋನ್", "🌱", "#e9f7ee", "Seasonal", "Concept", 0, "—", "Trial pending", "healthy",
                "Early planning", 25, "Sowing / cover crops",
                "Slopes, wet paddy fields & cover-crop broadcasting", "DGCA rules apply", "Seed spread depends on seed weight, height & wind",
                "Aerial granular/seed spreader payload concept", "Adjustable swath depending on terrain & flight height", "Battery-powered carrier with hopper",
                "Useful for hard-to-reach slopes or broadcasting cover crops on wet soil",
                "Test seed calibration on a small patch before covering the full field",
                "Drone broadcasting concept for light seeds, green-manure cover crops, and sloped or waterlogged fields. Real emergence rates depend on soil prep and rainfall."),
              { itemType: "machine", statusLabel: "Concept / Planning", powerSpec: "Battery + hopper spreader", useCase: "Cover-crop & paddy broadcasting", timeline: "R&D stage" }
            ),
            Object.assign(
              c("ndvi_drone", "Crop Survey Drone", "ಬೆಳೆ ಸರ್ವೆ ಡ್ರೋನ್", "🛸", "#edf4ff", "Seasonal", "Mapping", 0, "—", "Pilot stage", "healthy",
                "Mapping workflow planning", 35, "Periodic scouting",
                "All open fields, orchards & plantations", "DGCA rules apply", "Clear daylight & low-wind weather recommended",
                "Camera / multispectral scouting drone concept", "Captures overhead photos to spot uneven patches", "Battery-powered mapping flights",
                "Helps walk fields faster by flagging dry or weak areas for ground check",
                "Always verify aerial photos in the field before changing fertilizer or sprays",
                "Scouting drone designed to take overhead crop photos so farmers can inspect patchy growth faster. Final accuracy depends on camera quality and ground verification."),
              { itemType: "machine", statusLabel: "Pilot planning", powerSpec: "Battery + imaging camera", useCase: "Overhead scouting & uneven patch checks", timeline: "Pilot workflow stage" }
            )
          ]
        }
      ]
    }
  ];

  const IN_APP = window.location.pathname.includes("/app/");
  const ROOT_PREFIX = IN_APP ? "../" : "";
  const APP_PREFIX = IN_APP ? "" : "app/";
  const LANG_KEY = "msf_lang";

  const MONTHS_EN = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];
  const MONTHS_KN = [
    "ಜನವರಿ", "ಫೆಬ್ರವರಿ", "ಮಾರ್ಚ್", "ಏಪ್ರಿಲ್", "ಮೇ", "ಜೂನ್",
    "ಜುಲೈ", "ಆಗಸ್ಟ್", "ಸೆಪ್ಟೆಂಬರ್", "ಅಕ್ಟೋಬರ್", "ನವೆಂಬರ್", "ಡಿಸೆಂಬರ್"
  ];

  const AgriI18n = {
    LANG_KEY,
    MONTHS_EN,
    MONTHS_KN,
    getLang() {
      try {
        return localStorage.getItem(LANG_KEY) === "kn" ? "kn" : "en";
      } catch {
        return "en";
      }
    },
    t(en, kn) {
      return this.getLang() === "kn" ? (kn || en) : en;
    },
    applyDOM() {
      const lang = this.getLang();
      document.documentElement.lang = lang;
      document.body.classList.toggle("lang-kn", lang === "kn");

      document.querySelectorAll("[data-kn]").forEach((el) => {
        if (!el.dataset.enOriginal) {
          el.dataset.enOriginal = el.textContent;
        }
        el.textContent = lang === "kn" ? el.dataset.kn : el.dataset.enOriginal;
      });

      document.querySelectorAll("[data-kn-placeholder]").forEach((el) => {
        if (!el.dataset.enPlaceholder) {
          el.dataset.enPlaceholder = el.getAttribute("placeholder") || "";
        }
        el.setAttribute("placeholder", lang === "kn" ? el.dataset.knPlaceholder : el.dataset.enPlaceholder);
      });

      document.querySelectorAll("[data-app-lang-btn]").forEach((btn) => {
        const active = btn.dataset.appLangBtn === lang;
        btn.classList.toggle("active", active);
        btn.setAttribute("aria-pressed", String(active));
      });
    },
    setLang(lang) {
      const safe = lang === "kn" ? "kn" : "en";
      try {
        localStorage.setItem(LANG_KEY, safe);
      } catch {
        // ignore storage restrictions
      }
      this.applyDOM();
      window.dispatchEvent(new CustomEvent("msf:langchange", { detail: { lang: safe } }));
    },
    createToggleHtml() {
      const lang = this.getLang();
      return `
        <div class="app-lang-toggle" role="group" aria-label="Language switch">
          <button type="button" class="app-lang-btn kn ${lang === "kn" ? "active" : ""}" data-app-lang-btn="kn" aria-pressed="${lang === "kn"}">ಕನ್ನಡ</button>
          <button type="button" class="app-lang-btn ${lang === "en" ? "active" : ""}" data-app-lang-btn="en" aria-pressed="${lang === "en"}">EN</button>
        </div>
      `;
    },
    bindToggles() {
      document.querySelectorAll("[data-app-lang-btn]").forEach((btn) => {
        if (btn.dataset.langBound === "1") return;
        btn.dataset.langBound = "1";
        btn.addEventListener("click", () => this.setLang(btn.dataset.appLangBtn));
      });
    }
  };
  window.AgriI18n = AgriI18n;

  function buildMonthlyTasks(item, subCat, cat, monthIdx) {
    const m = typeof monthIdx === "number" ? monthIdx : new Date().getMonth();
    const type = window.AgriHelpers.getItemType(item, subCat, cat);
    const isDryHot = m >= 2 && m <= 4;       // Mar-May
    const isMonsoon = m >= 5 && m <= 8;      // Jun-Sep
    const isPostMonsoon = m >= 9 && m <= 10; // Oct-Nov
    const isWinter = m === 11 || m <= 1;     // Dec-Feb

    if (type === "animal") {
      if (isDryHot) {
        return [
          { icon: "💧", en: "Keep cool, clean drinking water available all day (refill shaded troughs twice).", kn: "ದಿನವಿಡೀ ತಂಪಾದ ಶುದ್ಧ ಕುಡಿಯುವ ನೀರು ಒದಗಿಸಿ (ನೆರಳಿನ ತೊಟ್ಟಿಗಳನ್ನು ದಿನಕ್ಕೆ 2 ಬಾರಿ ತುಂಬಿಸಿ)." },
          { icon: "🌬️", en: "Improve shed airflow and provide shade or gentle sprinkler cooling during midday heat.", kn: "ಕೊಟ್ಟಿಗೆಯಲ್ಲಿ ಗಾಳಿಯಾಡಲು ವ್ಯವಸ್ಥೆ ಮಾಡಿ; ಮಧ್ಯಾಹ್ನದ ಬಿಸಿಲಿನಲ್ಲಿ ನೆರಳು ಅಥವಾ ನೀರು ಸಿಂಪಡಣೆ ನೀಡಿ." },
          { icon: "🌾", en: "Add extra green fodder or silage plus mineral mixture to keep milk steady.", kn: "ಹಾಲಿನ ಇಳುವರಿ ಸ್ಥಿರವಾಗಿರಿಸಲು ಹಸಿರು ಮೇವು, ಸೈಲೇಜ್ ಮತ್ತು ಖನಿಜ ಮಿಶ್ರಣ ನೀಡಿ." }
        ];
      }
      if (isMonsoon) {
        return [
          { icon: "🧹", en: "Keep shed floors dry and clean to prevent hoof issues and udder infection.", kn: "ಗೊರಸು ಮತ್ತು ಕೆಚ್ಚಲು ಸೋಂಕು ತಡೆಯಲು ಕೊಟ್ಟಿಗೆ ನೆಲವನ್ನು ಒಣ ಮತ್ತು ಸ್ವಚ್ಛವಾಗಿಡಿ." },
          { icon: "💉", en: "Confirm monsoon vaccination (FMD / HS / BQ) and deworming schedule with your vet.", kn: "ಪಶುವೈದ್ಯರ ಸಲಹೆಯಂತೆ ಮಳೆಗಾಲದ ಲಸಿಕೆ ಮತ್ತು ಜಂತುನಾಶಕ ನೀಡಿ." },
          { icon: "🦟", en: "Check ears, neck, and udder regularly for ticks and biting flies.", kn: "ಉಣ್ಣೆ ಮತ್ತು ಕಚ್ಚುವ ನೊಣಗಳಿಗಾಗಿ ಕಿವಿ, ಕುತ್ತಿಗೆ ಮತ್ತು ಕೆಚ್ಚಲನ್ನು ನಿಯಮಿತವಾಗಿ ಪರೀಕ್ಷಿಸಿ." }
        ];
      }
      return [
        { icon: "🧼", en: "Wash teats cleanly before milking and check udder health for early mastitis signs.", kn: "ಹಾಲು ಕರೆಯುವ ಮೊದಲು ಕೆಚ್ಚಲು ಸ್ವಚ್ಛಗೊಳಿಸಿ ಮತ್ತು ಬಾವು/ಸೋಂಕಿನ ಚಿಹ್ನೆಗಳನ್ನು ಗಮನಿಸಿ." },
        { icon: "🌿", en: "Balance green fodder, dry straw, and concentrate based on daily milk output.", kn: "ದೈನಂದಿನ ಹಾಲಿನ ಇಳುವರಿಗೆ ತಕ್ಕಂತೆ ಹಸಿರು ಮೇವು, ಒಣ ಹುಲ್ಲು ಮತ್ತು ಪಶು ಆಹಾರ ನೀಡಿ." },
        { icon: "📋", en: "Note daily milk yield, feed intake, and breeding heat dates in your herd log.", kn: "ದೈನಂದಿನ ಹಾಲಿನ ಪ್ರಮಾಣ, ಮೇವು ಮತ್ತು ಗರ್ಭಧಾರಣಾ ದಿನಾಂಕಗಳನ್ನು ದಾಖಲಿಸಿ." }
      ];
    }

    if (type === "machine") {
      return [
        { icon: "🔋", en: "Check battery charge health, cables, and weather seals before field season.", kn: "ಕ್ಷೇತ್ರ ಕಾರ್ಯದ ಮೊದಲು ಬ್ಯಾಟರಿ ಚಾರ್ಜ್, ಕೇಬಲ್ ಮತ್ತು ವಾಟರ್ ಸೀಲ್‌ಗಳನ್ನು ಪರಿಶೀಲಿಸಿ." },
        { icon: "🛠️", en: "Clean mud, dust, and crop residue off moving joints, sensors, and nozzles.", kn: "ಚಲಿಸುವ ಭಾಗಗಳು, ಸೆನ್ಸರ್ ಮತ್ತು ನಾಜಲ್‌ಗಳಿಂದ ಮಣ್ಣು ಮತ್ತು ಧೂಳನ್ನು ಸ್ವಚ್ಛಗೊಳಿಸಿ." },
        { icon: "🧪", en: "Run a safe dry-area check first; for TVSD/pilots remember current numbers are simulation/design goals.", kn: "ಮೊದಲು ಸುರಕ್ಷಿತ ಜಾಗದಲ್ಲಿ ಪರೀಕ್ಷಿಸಿ; ಟಿವಿಎಸ್‌ಡಿ/ಪೈಲಟ್ ಮಾಹಿತಿಗಳು ಸಿಮ್ಯುಲೇಶನ್ ಮತ್ತು ವಿನ್ಯಾಸದ ಗುರಿಗಳು ಮಾತ್ರ." }
      ];
    }

    // Crops (by category / season)
    const subId = subCat?.id || "";
    const catId = cat?.id || "";

    if (subId === "poly_vegetables" || subId === "poly_floriculture" || catId === "vertical_hydroponics") {
      return [
        { icon: "🌡️", en: isDryHot ? "Watch midday heat and humidity; run shade net or airflow fans as needed." : "Monitor inside air temperature, humidity, and airflow to avoid leaf dampness.", kn: isDryHot ? "ಮಧ್ಯಾಹ್ನದ ಬಿಸಿಲು ಮತ್ತು ಆರ್ದ್ರತೆಯನ್ನು ಗಮನಿಸಿ; ಅಗತ್ಯವಿದ್ದರೆ ಶೇಡ್ ನೆಟ್/ಫ್ಯಾನ್ ಬಳಸಿ." : "ಎಲೆಗಳ ತೇವಾಂಶ ತಪ್ಪಿಸಲು ಒಳಗಿನ ಉಷ್ಣಾಂಶ, ಆರ್ದ್ರತೆ ಮತ್ತು ಗಾಳಿಯ ಸಂಚಾರ ಗಮನಿಸಿ." },
        { icon: "💧", en: "Check drip emitters / water channels daily for smooth flow and clean pH/EC.", kn: "ಹನಿ ನೀರಾವರಿ ಅಥವಾ ನೀರಿನ ನಾಲೆಗಳ ಹರಿವು, pH ಮತ್ತು EC ಅನ್ನು ಪ್ರತಿದಿನ ಪರಿಶೀಲಿಸಿ." },
        { icon: "🟡", en: "Inspect sticky traps and lower leaves early for thrips, mites, or whitefly.", kn: "ನುಸಿ, ಥ್ರಿಪ್ಸ್ ಮತ್ತು ಬಿಳಿನೊಣಕ್ಕಾಗಿ ಸ್ಟಿಕಿ ಟ್ರ್ಯಾಪ್ ಹಾಗೂ ಕೆಳ ಎಲೆಗಳನ್ನು ಗಮನಿಸಿ." }
      ];
    }

    if (isDryHot) {
      return [
        { icon: "💧", en: `Water ${item.name} in cool morning or evening hours and keep soil mulched to hold moisture.`, kn: `${item.localName || item.name} ಬೆಳೆಗೆ ಬೆಳಿಗ್ಗೆ ಅಥವಾ ಸಂಜೆ ನೀರು ನೀಡಿ; ತೇವಾಂಶ ಉಳಿಸಲು ಮಲ್ಚಿಂಗ್ ಮಾಡಿ.` },
        { icon: "👀", en: "Check leaves for heat stress, curling, mites, or early sucking pests once a week.", kn: "ವಾರಕ್ಕೊಮ್ಮೆ ಎಲೆಗಳು ಬಾಡುವುದು, ಮುದುಡುವುದು ಅಥವಾ ಕೀಟದ ಚಿಹ್ನೆಗಳನ್ನು ಪರಿಶೀಲಿಸಿ." },
        { icon: "🧰", en: "Plan next-season land prep, organic compost, and clean seeds before the rains arrive.", kn: "ಮಳೆಗಾಲಕ್ಕೂ ಮುನ್ನ ಭೂಮಿ ಸಿದ್ಧತೆ, ಸಾವಯವ ಗೊಬ್ಬರ ಮತ್ತು ಶುದ್ಧ ಬೀಜಗಳನ್ನು ಯೋಜಿಸಿ." }
      ];
    }
    if (isMonsoon) {
      return [
        { icon: "🌧️", en: `Keep drainage channels open around ${item.name} so excess rain does not stagnate at roots.`, kn: `ಬೇರುಗಳಲ್ಲಿ ನೀರು ನಿಲ್ಲದಂತೆ ${item.localName || item.name} ಸುತ್ತಲಿನ ಬಸಿಗಾಲುವೆಗಳನ್ನು ಸ್ವಚ್ಛವಾಗಿಡಿ.` },
        { icon: "🍄", en: "Watch closely for fungal spots, rot, and wilting during cloudy humid weeks.", kn: "ಮೋಡ ಮತ್ತು ತೇವ ವಾತಾವರಣದಲ್ಲಿ ಶಿಲೀಂಧ್ರ ರೋಗ, ಕೊಳೆ ಮತ್ತು ಬಾಡುವುದನ್ನು ಗಮನಿಸಿ." },
        { icon: "🌿", en: "Remove weeds early around the base so crops get sunlight, air, and nutrients.", kn: "ಬೆಳೆಗೆ ಗಾಳಿ, ಬೆಳಕು ಮತ್ತು ಪೋಷಕಾಂಶ ಸಿಗುವಂತೆ ಕಳೆಗಳನ್ನು ಬೇಗನೆ ತೆಗೆಯಿರಿ." }
      ];
    }
    if (isPostMonsoon) {
      return [
        { icon: "🧺", en: `Check crop maturity and prepare clean dry storage for ${item.name} if nearing harvest.`, kn: `${item.localName || item.name} ಕಟಾವಿಗೆ ಬಂದಿದ್ದರೆ ಪಕ್ವತೆ ಪರಿಶೀಲಿಸಿ ಮತ್ತು ಒಣ ಸಂಗ್ರಹಣೆ ಸಿದ್ಧಗೊಳಿಸಿ.` },
        { icon: "🌱", en: subId === "plantation" || subId === "fruits" || subId === "spices" ? "Replenish compost/mulch around basins while soil still holds moisture." : "Clear harvested crop residue and plan Rabi sowing with soil testing if due.", kn: subId === "plantation" || subId === "fruits" || subId === "spices" ? "ಮಣ್ಣಿನಲ್ಲಿ ತೇವಾಂಶ ಇರುವಾಗಲೇ ಬುಡದ ಸುತ್ತ ಕಾಂಪೋಸ್ಟ್ ಮತ್ತು ಮಲ್ಚಿಂಗ್ ಹಾಕಿ." : "ಕಟಾವಾದ ತ್ಯಾಜ್ಯ ತೆಗೆದು, ಅಗತ್ಯವಿದ್ದರೆ ಮಣ್ಣು ಪರೀಕ್ಷಿಸಿ ಹಿಂಗಾರು ಬಿತ್ತನೆ ಯೋಜಿಸಿ." },
        { icon: "🐛", en: "Scout regularly for post-monsoon borers, hoppers, and aphids before numbers build up.", kn: "ಮಳೆಗಾಲದ ನಂತರದ ಕೊರಕ, ಜಿಗಿಹುಳು ಮತ್ತು ಹೇನು ಕೀಟಗಳಿಗಾಗಿ ನಿಯಮಿತವಾಗಿ ಪರಿಶೀಲಿಸಿ." }
      ];
    }
    return [
      { icon: "💧", en: `Check root-zone moisture weekly and adjust irrigation intervals for ${item.name}.`, kn: `ವಾರಕ್ಕೊಮ್ಮೆ ಬೇರಿನ ಭಾಗದ ತೇವಾಂಶ ನೋಡಿ ${item.localName || item.name} ನೀರಾವರಿ ಹೊಂದಿಸಿ.` },
      { icon: "🧺", en: catId === "cereals" || catId === "pulses" || catId === "oilseeds" ? "Dry harvested grain thoroughly in sun before storing in airtight sacks." : "Pick mature produce in cool morning hours to keep freshness longer.", kn: catId === "cereals" || catId === "pulses" || catId === "oilseeds" ? "ಸಂಗ್ರಹಿಸುವ ಮೊದಲು ಧಾನ್ಯವನ್ನು ಬಿಸಿಲಿನಲ್ಲಿ ಚೆನ್ನಾಗಿ ಒಣಗಿಸಿ." : "ತಾಜಾತನ ಉಳಿಯಲು ಬೆಳಗಿನ ತಂಪಾದ ಸಮಯದಲ್ಲಿ ಕಟಾವು ಮಾಡಿ." },
      { icon: "📋", en: "Record what worked this season and check local KVK advice for upcoming crops.", kn: "ಈ ಹಂಗಾಮಿನ ಅನುಭವವನ್ನು ಬರೆದಿಟ್ಟುಕೊಳ್ಳಿ ಮತ್ತು ಮುಂದಿನ ಬೆಳೆಗೆ ಕೆವಿಕೆ (KVK) ಸಲಹೆ ಪಡೆಯಿರಿ." }
    ];
  }

  function buildPestCards(item, type) {
    const raw = String(item.pests || "").trim();
    if (type === "animal") {
      return [
        { icon: "🦠", title: "Udder & Mastitis Hygiene", kn: "ಕೆಚ್ಚಲು ಸ್ವಚ್ಛತೆ", note: "Wash udder before milking, dry gently, and check for swelling or flakes." },
        { icon: "🦟", title: "Ticks & Parasites", kn: "ಉಣ್ಣೆ ಮತ್ತು ಪರಾವಲಂಬಿಗಳು", note: "Inspect skin folds weekly; follow vet-advised deworming and tick control." },
        { icon: "💉", title: "Seasonal Vaccines", kn: "ಹಂಗಾಮಿ ಲಸಿಕೆಗಳು", note: raw || "Check FMD, HS & BQ schedule with your local veterinary officer." }
      ];
    }
    if (type === "machine") {
      return [
        { icon: "🛡️", title: "Operator Safety", kn: "ಬಳಕೆದಾರರ ಸುರಕ್ಷತೆ", note: "Keep hands clear of moving parts; follow label & safety rules before use." },
        { icon: "🔋", title: "Battery & Wiring", kn: "ಬ್ಯಾಟರಿ ಮತ್ತು ವೈರಿಂಗ್", note: "Inspect connectors for moisture/rust before charging or field work." },
        { icon: "📜", title: "Rules & Calibration", kn: "ನಿಯಮಗಳು ಮತ್ತು ಮಾಪನಾಂಕನ", note: raw || "Test in a small safe patch first; follow local DGCA rules for drones." }
      ];
    }
    const parts = raw.split(/—|-/).map((s) => s.trim()).filter(Boolean);
    const pestNames = (parts[0] || "Leaf pests & fungal spots").split(/,|&|\band\b/i).map((s) => s.trim()).filter(Boolean);
    const prevention = parts[1] || "Use clean seeds, good spacing, and ask your local KVK before spraying.";
    const icons = ["🐛", "🍄", "🪰", "🦠"];
    const cards = pestNames.slice(0, 3).map((name, idx) => ({
      icon: icons[idx % icons.length],
      title: name,
      kn: "ಸಾಮಾನ್ಯ ಕೀಟ/ರೋಗ",
      note: idx === 0 ? prevention : `Scout undersides of leaves & stems weekly. ${prevention}`
    }));
    if (cards.length < 2) {
      cards.push({
        icon: "🛡️",
        title: "Preventive Care",
        kn: "ಮುನ್ನೆಚ್ಚರಿಕೆ ಕ್ರಮ",
        note: "Maintain field airflow, remove sick leaves early, and avoid over-watering."
      });
    }
    return cards;
  }

  const FARMING_CAT_IDS = ["horticulture", "cereals", "pulses", "oilseeds", "commercial", "zaid_fodder"];
  const CATEGORY_OWNER_MODULE = {
    horticulture: "farming",
    cereals: "farming",
    pulses: "farming",
    oilseeds: "farming",
    commercial: "farming",
    zaid_fodder: "farming",
    protected_polyhouse: "vertical",
    vertical_hydroponics: "vertical",
    dairy_livestock: "dairy",
    robotics_agri: "robotics"
  };

  const MSF_MODULES = {
    dairy: {
      id: "dairy",
      name: "Dairy Farm App",
      knName: "ಡೈರಿ ಫಾರ್ಮ್ ಆ್ಯಪ್",
      shortName: "Dairy Farm",
      knShortName: "ಡೈರಿ ಫಾರ್ಮ್",
      icon: "🐄",
      accent: "#b77b16",
      accentSoft: "#fdf4e1",
      homeHref: "app/dairy.html",
      companyHref: "dairy-farm.html",
      companyLinkEn: "Company Dairy Page",
      companyLinkKn: "ಕಂಪನಿ ಡೈರಿ ಪುಟ",
      portalHref: "portals/login-dairy.html",
      categories: ["dairy_livestock"],
      searchPlaceholder: "Search dairy breeds & fodder...",
      searchPlaceholderKn: "ಹಸು/ಎಮ್ಮೆ ತಳಿಗಳು ಮತ್ತು ಮೇವನ್ನು ಹುಡುಕಿ...",
      cardDesc: "Track Malnad Gidda, Gir, HF Cross & Murrah herds alongside green fodder & silage.",
      cardDescKn: "ಮಲೆನಾಡು ಗಿಡ್ಡ, ಗಿರ್, HF ಕ್ರಾಸ್ ಮತ್ತು ಮುರ್ರಾ ತಳಿಗಳು ಹಾಗೂ ಹಸಿರು ಮೇವಿನ ನಿರ್ವಹಣೆ."
    },
    smartmeter: {
      id: "smartmeter",
      name: "Smart Meter App",
      knName: "ಸ್ಮಾರ್ಟ್ ಮೀಟರ್ ಆ್ಯಪ್",
      shortName: "Smart Meter",
      knShortName: "ಸ್ಮಾರ್ಟ್ ಮೀಟರ್",
      icon: "⚡",
      accent: "#1d6f8a",
      accentSoft: "#e6f4f8",
      homeHref: "app/smart-meter.html",
      companyHref: "smart-meter.html",
      companyLinkEn: "Company Smart Meter Page",
      companyLinkKn: "ಕಂಪನಿ ಸ್ಮಾರ್ಟ್ ಮೀಟರ್ ಪುಟ",
      portalHref: "portals/login-smartmeter.html",
      categories: [],
      searchPlaceholder: "Search meter console & sensors...",
      searchPlaceholderKn: "ಮೀಟರ್ ಮತ್ತು ಸೆನ್ಸರ್ ಹುಡುಕಿ...",
      cardDesc: "LoRa & Sub-GHz pump energy monitoring, drip flow checks, and sensor logs.",
      cardDescKn: "ಲೋರಾ ಪಂಪ್ ವಿದ್ಯುತ್ ಮೀಟರ್, ನೀರಿನ ಹರಿವು ಮತ್ತು ಸೆನ್ಸರ್ ದಾಖಲೆಗಳು."
    },
    vertical: {
      id: "vertical",
      name: "Vertical & Polyhouse App",
      knName: "ವರ್ಟಿಕಲ್ ಮತ್ತು ಪಾಲಿಹೌಸ್ ಆ್ಯಪ್",
      shortName: "Vertical & Polyhouse",
      knShortName: "ವರ್ಟಿಕಲ್ ಮತ್ತು ಪಾಲಿಹೌಸ್",
      icon: "🥬",
      accent: "#0d9488",
      accentSoft: "#e3f7ef",
      homeHref: "app/hydroponics.html",
      companyHref: "vertical-farm.html",
      companyLinkEn: "Company Vertical Page",
      companyLinkKn: "ಕಂಪನಿ ವರ್ಟಿಕಲ್ ಪುಟ",
      portalHref: "portals/login-vertical.html",
      categories: ["vertical_hydroponics", "protected_polyhouse"],
      searchPlaceholder: "Search hydro & polyhouse crops...",
      searchPlaceholderKn: "ಹೈಡ್ರೋ ಮತ್ತು ಪಾಲಿಹೌಸ್ ಬೆಳೆ ಹುಡುಕಿ...",
      cardDesc: "NFT hydroponics EC/pH tools and UV polyhouse climate (VPD) planning.",
      cardDescKn: "ಎನ್‌ಎಫ್‌ಟಿ ಹೈಡ್ರೋಪೋನಿಕ್ಸ್ EC/pH ಮತ್ತು ಪಾಲಿಹೌಸ್ VPD ಯೋಜನೆ."
    },
    robotics: {
      id: "robotics",
      name: "Robotics Fleet App",
      knName: "ರೋಬೋಟಿಕ್ಸ್ ಆ್ಯಪ್",
      shortName: "Robotics Fleet",
      knShortName: "ರೋಬೋಟಿಕ್ಸ್",
      icon: "🤖",
      accent: "#2563eb",
      accentSoft: "#e9effb",
      homeHref: "app/robotics.html",
      companyHref: "robotics-agri.html",
      companyLinkEn: "Company Robotics Page",
      companyLinkKn: "ಕಂಪನಿ ರೋಬೋಟಿಕ್ಸ್ ಪುಟ",
      portalHref: "portals/login-robotics.html",
      categories: ["robotics_agri"],
      searchPlaceholder: "Search rovers, drones & sensors...",
      searchPlaceholderKn: "ರೋವರ್, ಡ್ರೋನ್ ಮತ್ತು ಸೆನ್ಸರ್ ಹುಡುಕಿ...",
      cardDesc: "Planned rovers, TVSD transplanter (coming 2 Sep 2027), drones & LoRa sensors.",
      cardDescKn: "ರೋವರ್, TVSD ನಾಟಿ ಯಂತ್ರ (2 ಸೆಪ್ಟೆಂಬರ್ 2027), ಡ್ರೋನ್ ಮತ್ತು ಸೆನ್ಸರ್‌ಗಳು."
    },
    farming: {
      id: "farming",
      name: "Smart Farming App",
      knName: "ಸ್ಮಾರ್ಟ್ ಫಾರ್ಮಿಂಗ್ ಆ್ಯಪ್",
      shortName: "Smart Farming",
      knShortName: "ಸ್ಮಾರ್ಟ್ ಫಾರ್ಮಿಂಗ್",
      icon: "🌾",
      accent: "#3f8f4f",
      accentSoft: "#e7f3ea",
      homeHref: "app/farming.html",
      companyHref: "smart-farming-app.html",
      companyLinkEn: "Company Farming App Page",
      companyLinkKn: "ಕಂಪನಿ ಫಾರ್ಮಿಂಗ್ ಆ್ಯಪ್ ಪುಟ",
      portalHref: "portals/login-farming.html",
      categories: FARMING_CAT_IDS,
      searchPlaceholder: "Search crops & varieties...",
      searchPlaceholderKn: "ಬೆಳೆಗಳು ಮತ್ತು ತಳಿಗಳನ್ನು ಹುಡುಕಿ...",
      cardDesc: "Crop guides, land registry, intercrops, areca & honey planners in EN & KN.",
      cardDescKn: "ಬೆಳೆ ಮಾರ್ಗದರ್ಶಿಗಳು, ಜಮೀನು ದಾಖಲೆ, ಮಿಶ್ರ ಬೆಳೆ, ಅಡಿಕೆ ಮತ್ತು ಜೇನು ಯೋಜನೆ."
    },
    all: {
      id: "all",
      name: "Malnad Smart Farms App",
      knName: "ಮಲೆನಾಡು ಸ್ಮಾರ್ಟ್ ಫಾರ್ಮ್ಸ್ ಆ್ಯಪ್",
      shortName: "All Modules",
      knShortName: "ಎಲ್ಲಾ ವಿಭಾಗಗಳು",
      icon: "🌿",
      accent: "#0f3d2e",
      accentSoft: "#e7f3ea",
      homeHref: "dashboard.html",
      companyHref: "index.html",
      companyLinkEn: "Company Home",
      companyLinkKn: "ಕಂಪನಿ ಮುಖಪುಟ",
      portalHref: "login.html",
      categories: null, // null = all categories
      searchPlaceholder: "Search crops, animals, machines...",
      searchPlaceholderKn: "ಬೆಳೆಗಳು, ತಳಿಗಳು, ಯಂತ್ರಗಳನ್ನು ಹುಡುಕಿ...",
      cardDesc: "Full preview access across crops, dairy, vertical, smart meter & robotics.",
      cardDescKn: "ಬೆಳೆಗಳು, ಡೈರಿ, ವರ್ಟಿಕಲ್, ಸ್ಮಾರ್ಟ್ ಮೀಟರ್ ಮತ್ತು ರೋಬೋಟಿಕ್ಸ್ ಪೂರ್ಣ ನೋಟ."
    }
  };

  window.MSF_MODULES = MSF_MODULES;

  window.AgriModules = {
    STORAGE_KEY: "msf_module",
    MODULES: MSF_MODULES,
    getModule(id) {
      return MSF_MODULES[id] || MSF_MODULES.all;
    },
    getActiveModuleId() {
      try {
        const urlMod = new URLSearchParams(window.location.search).get("module");
        if (urlMod && Object.prototype.hasOwnProperty.call(MSF_MODULES, urlMod)) {
          sessionStorage.setItem(this.STORAGE_KEY, urlMod);
          if (urlMod !== "all") return urlMod;
        }
      } catch {
        // ignore
      }
      try {
        const val = sessionStorage.getItem(this.STORAGE_KEY);
        if (val && Object.prototype.hasOwnProperty.call(MSF_MODULES, val) && val !== "all") {
          return val;
        }
      } catch {
        // ignore storage errors
      }
      // Main-login users ("all"): a module page still shows ONLY its own module (owner: "if I click Dairy, only dairy").
      // The full menu stays on the dashboard launcher and on shared pages (crops/category with cat=all).
      try {
        const page = (window.location.pathname.split("/").pop() || "dashboard.html").toLowerCase();
        if (page !== "dashboard.html") {
          const owner = this.getOwnerModuleForPage(page, window.location.search);
          if (owner && Object.prototype.hasOwnProperty.call(MSF_MODULES, owner)) return owner;
        }
      } catch {
        // ignore
      }
      return "all";
    },
    setActiveModuleId(id) {
      const safe = Object.prototype.hasOwnProperty.call(MSF_MODULES, id) ? id : "all";
      try {
        sessionStorage.setItem(this.STORAGE_KEY, safe);
      } catch {
        // ignore storage errors
      }
      return safe;
    },
    getActiveModule() {
      return this.getModule(this.getActiveModuleId());
    },
    getScopedCategories(modId) {
      const id = modId || this.getActiveModuleId();
      const mod = this.getModule(id);
      if (!mod.categories) return window.AGRI_CATEGORIES;
      return window.AGRI_CATEGORIES.filter((cat) => mod.categories.includes(cat.id));
    },
    getScopedEntries(modId) {
      const id = modId || this.getActiveModuleId();
      const mod = this.getModule(id);
      const allowed = mod.categories ? new Set(mod.categories) : null;
      const entries = [];
      window.AGRI_CATEGORIES.forEach((cat) => {
        if (allowed && !allowed.has(cat.id)) return;
        cat.subCategories.forEach((subCat) => {
          subCat.crops.forEach((crop) => {
            entries.push({ cat, subCat, crop, itemType: window.AgriHelpers.getItemType(crop, subCat, cat) });
          });
        });
      });
      return entries;
    },
    getOwnerModuleForCategory(catId) {
      return CATEGORY_OWNER_MODULE[catId] || null;
    },
    getOwnerModuleForPage(pageName, searchStr) {
      const params = new URLSearchParams(searchStr || "");
      const p = String(pageName || "").toLowerCase();
      if (p === "dairy.html") return "dairy";
      if (p === "farming.html") return "farming";
      if (p === "smart-meter.html" || p === "monitoring.html") return "smartmeter";
      if (p === "hydroponics.html" || p === "polyhouse.html") return "vertical";
      if (p === "robotics.html") return "robotics";
      if (
        p === "dashboard.html" ||
        p === "land-registry.html" ||
        p === "land-plan.html" ||
        p === "areca.html" ||
        p === "areca-land.html" ||
        p === "honey.html" ||
        p === "honey-land.html"
      ) {
        return "farming";
      }
      if (p === "category.html" || p === "crops.html") {
        const catParam = params.get("cat") || "all";
        if (catParam === "all") return null; // allowed in current module, filtered to it
        return this.getOwnerModuleForCategory(catParam);
      }
      if (p === "crop-detail.html" || p === "item-detail.html") {
        const itemId = params.get("id");
        if (!itemId) return null;
        const ctx = window.AgriHelpers.findCropContext(itemId);
        return ctx ? this.getOwnerModuleForCategory(ctx.cat.id) : null;
      }
      return null;
    },
    getTopNavLinks(modId) {
      const id = modId || this.getActiveModuleId();
      if (id === "dairy") {
        return [
          { href: "dairy-farm.html", label: "Company Dairy", kn: "ಕಂಪನಿ ಡೈರಿ", active: false },
          { href: "app/dairy.html", label: "Dairy Dashboard", kn: "ಡೈರಿ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್", active: true },
          { href: "app/crops.html?cat=dairy_livestock&sub=dairy_breeds", label: "Dairy Breeds", kn: "ಹಸು/ಎಮ್ಮೆ ತಳಿಗಳು", active: false },
          { href: "app/crops.html?cat=dairy_livestock&sub=green_fodder", label: "Green Fodder", kn: "ಹಸಿರು ಮೇವು", active: false }
        ];
      }
      if (id === "smartmeter") {
        return [
          { href: "smart-meter.html", label: "Company Smart Meter", kn: "ಕಂಪನಿ ಸ್ಮಾರ್ಟ್ ಮೀಟರ್", active: false },
          { href: "app/smart-meter.html", label: "Smart Meter Console", kn: "ಸ್ಮಾರ್ಟ್ ಮೀಟರ್ ಕನ್ಸೋಲ್", active: true },
          { href: "app/monitoring.html", label: "Monitoring & Sensors", kn: "ಮೇಲ್ವಿಚಾರಣೆ ಮತ್ತು ಸೆನ್ಸರ್", active: false }
        ];
      }
      if (id === "vertical") {
        return [
          { href: "vertical-farm.html", label: "Company Vertical", kn: "ಕಂಪನಿ ವರ್ಟಿಕಲ್", active: false },
          { href: "app/hydroponics.html", label: "Hydroponics", kn: "ಹೈಡ್ರೋಪೋನಿಕ್ಸ್", active: true },
          { href: "app/polyhouse.html", label: "Polyhouse", kn: "ಪಾಲಿಹೌಸ್", active: false },
          { href: "app/crops.html?cat=vertical_hydroponics", label: "Hydro Crops", kn: "ಹೈಡ್ರೋ ಬೆಳೆಗಳು", active: false },
          { href: "app/crops.html?cat=protected_polyhouse", label: "Polyhouse Crops", kn: "ಪಾಲಿಹೌಸ್ ಬೆಳೆಗಳು", active: false }
        ];
      }
      if (id === "robotics") {
        return [
          { href: "robotics-agri.html", label: "Company Robotics", kn: "ಕಂಪನಿ ರೋಬೋಟಿಕ್ಸ್", active: false },
          { href: "app/robotics.html", label: "Robotics Console", kn: "ರೋಬೋಟಿಕ್ಸ್ ಕನ್ಸೋಲ್", active: true },
          { href: "app/crops.html?cat=robotics_agri", label: "Robots & Drones", kn: "ರೋಬೋಟ್ ಮತ್ತು ಡ್ರೋನ್", active: false }
        ];
      }
      if (id === "farming") {
        return [
          { href: "smart-farming-app.html", label: "Farming App Page", kn: "ಫಾರ್ಮಿಂಗ್ ಆ್ಯಪ್ ಪುಟ", active: false },
          { href: "dashboard.html", label: "Crop Management", kn: "ಬೆಳೆ ನಿರ್ವಹಣೆ", active: true },
          { href: "app/category.html?cat=all", label: "Categories", kn: "ವಿಭಾಗಗಳು", active: false },
          { href: "app/crops.html?cat=all", label: "All Crops", kn: "ಎಲ್ಲಾ ಬೆಳೆಗಳು", active: false },
          { href: "app/land-registry.html?crop=all", label: "Land Registry", kn: "ಜಮೀನು ನೋಂದಣಿ", active: false },
          { href: "app/areca.html", label: "Areca", kn: "ಅಡಿಕೆ", active: false },
          { href: "app/honey.html", label: "Honey", kn: "ಜೇನು ಕೃಷಿ", active: false }
        ];
      }
      // "all"
      return [
        { href: "index.html", label: "Home", kn: "ಮುಖಪುಟ", active: false },
        { href: "dashboard.html", label: "Crop Management", kn: "ಬೆಳೆ ನಿರ್ವಹಣೆ", active: true },
        { href: "app/dairy.html", label: "Dairy Farm", kn: "ಡೈರಿ ಫಾರ್ಮ್", active: false },
        { href: "app/polyhouse.html", label: "Polyhouse", kn: "ಪಾಲಿಹೌಸ್", active: false },
        { href: "app/hydroponics.html", label: "Vertical & Hydro", kn: "ವರ್ಟಿಕಲ್ ಮತ್ತು ಹೈಡ್ರೋ", active: false },
        { href: "app/smart-meter.html", label: "Smart Meter", kn: "ಸ್ಮಾರ್ಟ್ ಮೀಟರ್", active: false },
        { href: "app/robotics.html", label: "Robotics", kn: "ರೋಬೋಟಿಕ್ಸ್", active: false },
        { href: "app/monitoring.html", label: "Monitoring", kn: "ಮೇಲ್ವಿಚಾರಣೆ", active: false }
      ];
    },
    buildSidebarHtml(modId, activeKey, currentPage) {
      const inner = this.buildModuleSidebarHtml(modId, activeKey, currentPage);
      if (modId === "all") return inner;
      const back = `<a class="cat-nav-item" href="${ROOT_PREFIX}app/modules.html?module=all"><span class="cat-nav-left"><span aria-hidden="true">⬅️</span><span data-kn="ಎಲ್ಲಾ ವಿಭಾಗಗಳು">All Modules</span></span></a>`;
      return back + inner;
    },
    buildModuleSidebarHtml(modId, activeKey, currentPage) {
      const mod = this.getModule(modId);
      const esc = (s) => window.AgriHelpers.escapeHtml(s);
      const params = new URLSearchParams(window.location.search);
      const subParam = params.get("sub") || "";
      const itemIdParam = params.get("id") || "";
      const catParam = params.get("cat") || "";

      const navItem = (href, icon, label, knLabel, badge, active) => `
        <a class="cat-nav-item ${active ? "active" : ""}" href="${href}"${active ? ' aria-current="page"' : ""}>
          <span class="cat-nav-left"><span aria-hidden="true">${icon}</span><span data-kn="${esc(knLabel)}">${esc(label)}</span></span>
          ${badge !== null && badge !== undefined && badge !== "" ? `<span class="cat-count">${esc(badge)}</span>` : ""}
        </a>`;
      const sectionLabel = (en, kn) => `<div class="sidebar-label" style="margin-top: 8px;" data-kn="${esc(kn)}">${esc(en)}</div>`;
      const signOutBtn = () => `
        <button type="button" class="cat-nav-item sidebar-signout-item" data-module-signout="1">
          <span class="cat-nav-left"><span aria-hidden="true">🚪</span><span data-kn="ಸೈನ್ ಔಟ್">Sign Out</span></span>
        </button>`;

      const isActive = (k) => activeKey === k;

      if (mod.id === "dairy") {
        const dairyCat = window.AgriHelpers.getCategory("dairy_livestock");
        const breedsSub = dairyCat ? window.AgriHelpers.getSubCategory(dairyCat, "dairy_breeds") : null;
        const fodderSub = dairyCat ? window.AgriHelpers.getSubCategory(dairyCat, "green_fodder") : null;
        const breedCount = breedsSub ? breedsSub.crops.length : 0;
        const fodderCount = fodderSub ? fodderSub.crops.length : 0;

        let html = `
          ${navItem(`${APP_PREFIX}dairy.html`, "🐄", "Dairy Dashboard", "ಡೈರಿ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್", "Home", isActive("dairy") && currentPage === "dairy.html")}
          ${navItem(`${APP_PREFIX}crops.html?cat=dairy_livestock&sub=dairy_breeds`, "🥛", "Dairy Breeds", "ಹಸು/ಎಮ್ಮೆ ತಳಿಗಳು", breedCount, catParam === "dairy_livestock" && subParam === "dairy_breeds")}
          ${navItem(`${APP_PREFIX}crops.html?cat=dairy_livestock&sub=green_fodder`, "🌾", "Green Fodder & Silage", "ಹಸಿರು ಮೇವು ಮತ್ತು ಸೈಲೇಜ್", fodderCount, catParam === "dairy_livestock" && subParam === "green_fodder")}
        `;
        if (breedsSub && breedsSub.crops.length > 0) {
          html += sectionLabel("Breed Guides", "ತಳಿ ಮಾರ್ಗದರ್ಶಿಗಳು");
          breedsSub.crops.forEach((b) => {
            html += navItem(
              window.AgriHelpers.getCropUrl(b.id),
              b.icon,
              b.name,
              b.localName || b.name,
              "",
              itemIdParam === b.id
            );
          });
        }
        if (fodderSub && fodderSub.crops.length > 0) {
          html += sectionLabel("Fodder Guides", "ಮೇವಿನ ಮಾರ್ಗದರ್ಶಿಗಳು");
          fodderSub.crops.forEach((f) => {
            html += navItem(
              window.AgriHelpers.getCropUrl(f.id),
              f.icon,
              f.name.split(" & ")[0],
              f.localName || f.name,
              "",
              itemIdParam === f.id
            );
          });
        }
        html += sectionLabel("More", "ಇನ್ನಷ್ಟು");
        html += navItem(`${ROOT_PREFIX}dairy-farm.html`, "🏡", "Company Dairy Page", "ಕಂಪನಿ ಡೈರಿ ಪುಟ", "Web", false);
        html += signOutBtn();
        return html;
      }

      if (mod.id === "smartmeter") {
        return `
          ${navItem(`${APP_PREFIX}smart-meter.html`, "⚡", "Smart Meter Console", "ಸ್ಮಾರ್ಟ್ ಮೀಟರ್ ಕನ್ಸೋಲ್", "AMI", isActive("smart_meter") || currentPage === "smart-meter.html")}
          ${navItem(`${APP_PREFIX}monitoring.html`, "📡", "Crop Monitoring / Sensors", "ಬೆಳೆ ಮೇಲ್ವಿಚಾರಣೆ / ಸೆನ್ಸರ್", "IoT", isActive("monitoring") || currentPage === "monitoring.html")}
          ${sectionLabel("More", "ಇನ್ನಷ್ಟು")}
          ${navItem(`${ROOT_PREFIX}smart-meter.html`, "🏡", "Company Smart Meter Page", "ಕಂಪನಿ ಸ್ಮಾರ್ಟ್ ಮೀಟರ್ ಪುಟ", "Web", false)}
          ${signOutBtn()}
        `;
      }

      if (mod.id === "vertical") {
        const vhCat = window.AgriHelpers.getCategory("vertical_hydroponics");
        const polyCat = window.AgriHelpers.getCategory("protected_polyhouse");
        const vhCount = window.AgriHelpers.getCategoryItemCount(vhCat);
        const polyCount = window.AgriHelpers.getCategoryItemCount(polyCat);
        return `
          ${navItem(`${APP_PREFIX}hydroponics.html`, "🥬", "Hydroponics Console", "ಹೈಡ್ರೋಪೋನಿಕ್ಸ್ ಕನ್ಸೋಲ್", "NFT", isActive("hydroponics") || currentPage === "hydroponics.html")}
          ${navItem(`${APP_PREFIX}polyhouse.html`, "🏡", "Polyhouse Console", "ಪಾಲಿಹೌಸ್ ಕನ್ಸೋಲ್", "VPD", isActive("polyhouse") || currentPage === "polyhouse.html")}
          ${sectionLabel("Crop Lists", "ಬೆಳೆ ಪಟ್ಟಿಗಳು")}
          ${navItem(`${APP_PREFIX}crops.html?cat=vertical_hydroponics`, "💧", "Vertical & Hydro Crops", "ವರ್ಟಿಕಲ್ ಮತ್ತು ಹೈಡ್ರೋ ಬೆಳೆಗಳು", vhCount, catParam === "vertical_hydroponics" || isActive("vertical_hydroponics"))}
          ${navItem(`${APP_PREFIX}crops.html?cat=protected_polyhouse`, "🫑", "Polyhouse Crops", "ಪಾಲಿಹೌಸ್ ಬೆಳೆಗಳು", polyCount, catParam === "protected_polyhouse" || isActive("protected_polyhouse"))}
          ${sectionLabel("More", "ಇನ್ನಷ್ಟು")}
          ${navItem(`${ROOT_PREFIX}vertical-farm.html`, "🌐", "Company Vertical Page", "ಕಂಪನಿ ವರ್ಟಿಕಲ್ ಪುಟ", "Web", false)}
          ${navItem(`${ROOT_PREFIX}polyhouse.html`, "🌿", "Company Polyhouse Page", "ಕಂಪನಿ ಪಾಲಿಹೌಸ್ ಪುಟ", "Web", false)}
          ${signOutBtn()}
        `;
      }

      if (mod.id === "robotics") {
        const roboCat = window.AgriHelpers.getCategory("robotics_agri");
        const totalUnits = window.AgriHelpers.getCategoryItemCount(roboCat);
        let html = `
          ${navItem(`${APP_PREFIX}robotics.html`, "🤖", "Robotics Console", "ರೋಬೋಟಿಕ್ಸ್ ಕನ್ಸೋಲ್", "Fleet", isActive("robotics") || currentPage === "robotics.html")}
          ${navItem(`${APP_PREFIX}crops.html?cat=robotics_agri`, "🛸", "Robots & Drones List", "ರೋಬೋಟ್ ಮತ್ತು ಡ್ರೋನ್ ಪಟ್ಟಿ", totalUnits, catParam === "robotics_agri" && !subParam)}
        `;
        if (roboCat) {
          html += sectionLabel("Units & Sensors", "ಯಂತ್ರಗಳು ಮತ್ತು ಸೆನ್ಸರ್");
          roboCat.subCategories.forEach((sc) => {
            sc.crops.forEach((u) => {
              html += navItem(
                window.AgriHelpers.getCropUrl(u.id),
                u.icon,
                u.name,
                u.localName || u.name,
                "",
                itemIdParam === u.id
              );
            });
          });
        }
        html += sectionLabel("More", "ಇನ್ನಷ್ಟು");
        html += navItem(`${ROOT_PREFIX}robotics-agri.html`, "🌐", "Company Robotics Page", "ಕಂಪನಿ ರೋಬೋಟಿಕ್ಸ್ ಪುಟ", "Web", false);
        html += signOutBtn();
        return html;
      }

      if (mod.id === "farming") {
        const farmingCats = this.getScopedCategories("farming");
        const totalSubCats = farmingCats.reduce((sum, c) => sum + c.subCategories.length, 0);
        const totalCrops = this.getScopedEntries("farming").length;
        let html = `
          ${navItem(`${APP_PREFIX}farming.html`, "📦", "Smart Farming Home", "ಸ್ಮಾರ್ಟ್ ಫಾರ್ಮಿಂಗ್ ಮುಖಪುಟ", farmingCats.length, isActive("home"))}
          ${navItem(`${APP_PREFIX}category.html?cat=all`, "🗂️", "Crop Sub-Categories", "ಬೆಳೆ ಉಪ-ವಿಭಾಗಗಳು", totalSubCats, isActive("all_subcategories"))}
          ${navItem(`${APP_PREFIX}crops.html?cat=all`, "🌍", "All Crops", "ಎಲ್ಲಾ ಬೆಳೆಗಳು", totalCrops, isActive("all_crops"))}
          ${sectionLabel("Land & Planners", "ಜಮೀನು ಮತ್ತು ಯೋಜನೆ")}
          ${navItem(`${APP_PREFIX}land-registry.html?crop=all`, "📋", "Land Registry", "ಜಮೀನು ನೋಂದಣಿ", "Reg", isActive("land_registry"))}
          ${navItem(`${APP_PREFIX}areca.html`, "🌴", "Areca Registry", "ಅಡಿಕೆ ಜಮೀನು", "Areca", isActive("areca"))}
          ${navItem(`${APP_PREFIX}honey.html`, "🍯", "Honey / Apiculture", "ಜೇನು ಕೃಷಿ", "Bees", isActive("honey"))}
          ${sectionLabel("Crop Categories", "ಬೆಳೆ ವಿಭಾಗಗಳು")}
        `;
        farmingCats.forEach((cat) => {
          const shortEn = cat.name.split(" (")[0];
          const count = window.AgriHelpers.getCategoryItemCount(cat);
          html += navItem(
            `${APP_PREFIX}category.html?cat=${cat.id}`,
            cat.icon,
            shortEn,
            cat.localName.split(" •")[0],
            count,
            isActive(cat.id)
          );
        });
        html += sectionLabel("More", "ಇನ್ನಷ್ಟು");
        html += navItem(`${ROOT_PREFIX}smart-farming-app.html`, "🌐", "Company Farming Page", "ಕಂಪನಿ ಫಾರ್ಮಿಂಗ್ ಪುಟ", "Web", false);
        html += signOutBtn();
        return html;
      }

      // "all" = the app home: one entry per module; each module then shows only its own things (owner's rule).
      let html = `
        ${navItem(`${APP_PREFIX}modules.html?module=all`, "🌿", "App Home: All Modules", "ಆ್ಯಪ್ ಮುಖಪುಟ: ಎಲ್ಲಾ ವಿಭಾಗಗಳು", null, currentPage === "modules.html")}
        ${sectionLabel("Modules", "ವಿಭಾಗಗಳು")}
      `;
      ["farming", "dairy", "smartmeter", "vertical", "robotics"].forEach((id) => {
        const m = this.getModule(id);
        html += navItem(`${ROOT_PREFIX}${m.homeHref}?module=${id}`, m.icon, m.shortName, m.knShortName, null, false);
      });
      html += sectionLabel("More", "ಇನ್ನಷ್ಟು");
      html += navItem(`${ROOT_PREFIX}index.html`, "🏡", "Company Home", "ಕಂಪನಿ ಮುಖಪುಟ", "Web", false);
      html += signOutBtn();
      return html;
    }
  };

  window.AgriHelpers = {
    getQueryParam(key) {
      return new URLSearchParams(window.location.search).get(key);
    },
    getCategory(catId) {
      return window.AGRI_CATEGORIES.find((cat) => cat.id === catId) || null;
    },
    getSubCategory(cat, subId) {
      return cat ? cat.subCategories.find((s) => s.id === subId) || null : null;
    },
    getItemType(item, subCat, cat) {
      if (item && item.itemType) return item.itemType;
      if (subCat && subCat.itemType) return subCat.itemType;
      if (cat && (cat.itemType === "machine" || cat.itemType === "animal")) return cat.itemType;
      return "crop";
    },
    getItemNoun(type, count) {
      const n = Number(count) || 0;
      if (type === "animal") return n === 1 ? "breed" : "breeds";
      if (type === "machine") return n === 1 ? "unit" : "units";
      if (type === "mixed") return n === 1 ? "item" : "items";
      return n === 1 ? "crop" : "crops";
    },
    getItemNounKn(type) {
      if (type === "animal") return "ತಳಿಗಳು";
      if (type === "machine") return "ಯಂತ್ರಗಳು";
      if (type === "mixed") return "ಅಂಶಗಳು";
      return "ಬೆಳೆಗಳು";
    },
    getCategoryItemCount(cat) {
      return cat ? cat.subCategories.reduce((sum, sc) => sum + sc.crops.length, 0) : 0;
    },
    findCropContext(cropId) {
      for (const cat of window.AGRI_CATEGORIES) {
        for (const subCat of cat.subCategories) {
          const crop = subCat.crops.find((cr) => cr.id === cropId);
          if (crop) return { cat, subCat, crop };
        }
      }
      return null;
    },
    getAllCropEntries() {
      const entries = [];
      window.AGRI_CATEGORIES.forEach((cat) => {
        cat.subCategories.forEach((subCat) => {
          subCat.crops.forEach((crop) => {
            entries.push({ cat, subCat, crop, itemType: this.getItemType(crop, subCat, cat) });
          });
        });
      });
      return entries;
    },
    getCropUrl(cropId) {
      const ctx = this.findCropContext(cropId);
      const type = ctx ? this.getItemType(ctx.crop, ctx.subCat, ctx.cat) : "crop";
      if (type === "animal" || type === "machine") {
        return `${APP_PREFIX}item-detail.html?id=${encodeURIComponent(cropId)}`;
      }
      return `${APP_PREFIX}crop-detail.html?id=${encodeURIComponent(cropId)}`;
    },
    getMonthlyTasks: buildMonthlyTasks,
    getPestCards: buildPestCards,
    getSummaryStats(modId) {
      const entries = modId ? window.AgriModules.getScopedEntries(modId) : this.getAllCropEntries();
      const cats = modId ? window.AgriModules.getScopedCategories(modId) : window.AGRI_CATEGORIES;
      const totalSubCategories = cats.reduce((sum, c) => sum + c.subCategories.length, 0);
      const totalCrops = entries.length;
      const cropOnlyEntries = entries.filter((e) => e.itemType === "crop");
      const animalCount = entries.filter((e) => e.itemType === "animal").length;
      const machineCount = entries.filter((e) => e.itemType === "machine").length;
      const attentionCount = cropOnlyEntries.filter((e) => e.crop.status === "attention").length;
      const optimalCount = cropOnlyEntries.length - attentionCount;
      const avgMoisture = Math.round(
        cropOnlyEntries.reduce((sum, e) => sum + Number(e.crop.moisture || 0), 0) / Math.max(1, cropOnlyEntries.length)
      );
      let registeredLandsCount = 0;
      try {
        const generic = JSON.parse(localStorage.getItem("verdant_all_crop_lands_v2") || "[]");
        const areca = JSON.parse(localStorage.getItem("verdant_areca_lands_v2") || "[]");
        const honey = JSON.parse(localStorage.getItem("verdant_honey_lands_v2") || "[]");
        const dairy = JSON.parse(localStorage.getItem("malnad_dairy_herd_v1") || "[]");
        if (modId === "farming") {
          registeredLandsCount =
            (Array.isArray(generic) ? generic.length : 0) +
            (Array.isArray(areca) ? areca.length : 0) +
            (Array.isArray(honey) ? honey.length : 0);
        } else if (modId === "dairy") {
          registeredLandsCount = Array.isArray(dairy) ? dairy.length : 0;
        } else {
          registeredLandsCount =
            (Array.isArray(generic) ? generic.length : 0) +
            (Array.isArray(areca) ? areca.length : 0) +
            (Array.isArray(honey) ? honey.length : 0) +
            (Array.isArray(dairy) ? dairy.length : 0);
        }
      } catch {
        registeredLandsCount = 0;
      }
      return {
        totalCategories: cats.length,
        totalSubCategories,
        totalCrops,
        cropOnlyCount: cropOnlyEntries.length,
        animalCount,
        machineCount,
        attentionCount,
        optimalCount,
        avgMoisture,
        registeredLandsCount
      };
    },
    mountGlobalSearch(hostEl) {
      if (!hostEl || hostEl.querySelector(".global-app-search")) return;
      const mod = window.AgriModules.getActiveModule();
      const entries = window.AgriModules.getScopedEntries(mod.id);
      const quickItems = mod.id === "smartmeter"
        ? [
            { name: "Smart Meter Console", localName: "ಸ್ಮಾರ್ಟ್ ಮೀಟರ್ ಕನ್ಸೋಲ್", icon: "⚡", sub: "Pump AMI & flow logs", href: `${APP_PREFIX}smart-meter.html`, type: "tool" },
            { name: "Crop Monitoring & Sensors", localName: "ಬೆಳೆ ಮೇಲ್ವಿಚಾರಣೆ ಮತ್ತು ಸೆನ್ಸರ್", icon: "📡", sub: "Field sensors & alerts", href: `${APP_PREFIX}monitoring.html`, type: "tool" },
            { name: "Company Smart Meter Page", localName: "ಸ್ಮಾರ್ಟ್ ಮೀಟರ್ ಮಾಹಿತಿ ಪುಟ", icon: "🏡", sub: "LoRa & AMI overview", href: `${ROOT_PREFIX}smart-meter.html`, type: "tool" }
          ]
        : [];

      const wrap = document.createElement("div");
      wrap.className = "global-app-search";
      wrap.setAttribute("role", "search");

      const icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      icon.setAttribute("width", "16");
      icon.setAttribute("height", "16");
      icon.setAttribute("viewBox", "0 0 24 24");
      icon.setAttribute("fill", "none");
      icon.setAttribute("stroke", "currentColor");
      icon.setAttribute("stroke-width", "2.2");
      icon.setAttribute("aria-hidden", "true");
      icon.innerHTML = '<circle cx="11" cy="11" r="8"></circle><path d="m21 21-4.3-4.3"></path>';

      const input = document.createElement("input");
      input.type = "search";
      input.className = "global-search-input";
      const phEn = mod.searchPlaceholder || "Search crops, animals, machines...";
      const phKn = mod.searchPlaceholderKn || "ಬೆಳೆಗಳು, ತಳಿಗಳು, ಯಂತ್ರಗಳನ್ನು ಹುಡುಕಿ...";
      input.setAttribute("aria-label", phEn);
      input.setAttribute("placeholder", phEn);
      input.dataset.knPlaceholder = phKn;
      input.autocomplete = "off";

      const dropdown = document.createElement("div");
      dropdown.className = "global-search-results";
      dropdown.hidden = true;
      dropdown.setAttribute("role", "listbox");

      wrap.appendChild(icon);
      wrap.appendChild(input);
      wrap.appendChild(dropdown);
      hostEl.prepend(wrap);

      const typeLabel = (t) => {
        if (t === "animal") return AgriI18n.t("Dairy breed", "ಹಸು/ಎಮ್ಮೆ ತಳಿ");
        if (t === "machine") return AgriI18n.t("Machine / sensor", "ಯಂತ್ರ / ಸೆನ್ಸರ್");
        if (t === "tool") return AgriI18n.t("Smart Meter", "ಸ್ಮಾರ್ಟ್ ಮೀಟರ್");
        return AgriI18n.t("Crop", "ಬೆಳೆ");
      };

      const renderResults = () => {
        const q = input.value.trim().toLowerCase();
        if (!q) {
          dropdown.hidden = true;
          dropdown.replaceChildren();
          return;
        }
        const results = [];
        if (quickItems.length > 0) {
          quickItems.forEach((qi) => {
            if (
              qi.name.toLowerCase().includes(q) ||
              qi.localName.toLowerCase().includes(q) ||
              qi.sub.toLowerCase().includes(q)
            ) {
              results.push({
                href: qi.href,
                icon: qi.icon,
                titleEn: qi.name,
                titleKn: qi.localName,
                meta: `${typeLabel("tool")} · ${qi.sub}`
              });
            }
          });
        } else {
          entries.filter(({ cat, subCat, crop }) => (
            crop.name.toLowerCase().includes(q) ||
            (crop.localName || "").toLowerCase().includes(q) ||
            (crop.desc || "").toLowerCase().includes(q) ||
            (crop.varieties || "").toLowerCase().includes(q) ||
            subCat.name.toLowerCase().includes(q) ||
            cat.name.toLowerCase().includes(q)
          )).slice(0, 10).forEach(({ subCat, crop, itemType }) => {
            results.push({
              href: this.getCropUrl(crop.id),
              icon: crop.icon,
              titleEn: crop.name,
              titleKn: crop.localName ? `${crop.localName} (${crop.name})` : crop.name,
              meta: `${typeLabel(itemType)} · ${subCat.name}`
            });
          });
        }

        dropdown.replaceChildren();
        if (results.length === 0) {
          const empty = document.createElement("div");
          empty.className = "global-search-empty";
          empty.textContent = AgriI18n.t(
            `No match in ${mod.shortName} for "${input.value.trim()}"`,
            `${mod.knShortName} ನಲ್ಲಿ "${input.value.trim()}" ಗೆ ಫಲಿತಾಂಶವಿಲ್ಲ`
          );
          dropdown.appendChild(empty);
        } else {
          results.forEach((item) => {
            const link = document.createElement("a");
            link.className = "global-search-item";
            link.href = item.href;
            link.setAttribute("role", "option");

            const ic = document.createElement("span");
            ic.className = "global-search-icon";
            ic.textContent = item.icon;

            const textWrap = document.createElement("span");
            textWrap.className = "global-search-text";

            const title = document.createElement("strong");
            title.textContent = AgriI18n.getLang() === "kn" ? item.titleKn : item.titleEn;

            const meta = document.createElement("span");
            meta.textContent = item.meta;

            textWrap.appendChild(title);
            textWrap.appendChild(meta);

            const arrow = document.createElement("span");
            arrow.className = "global-search-arrow";
            arrow.textContent = "→";

            link.appendChild(ic);
            link.appendChild(textWrap);
            link.appendChild(arrow);
            dropdown.appendChild(link);
          });
        }
        dropdown.hidden = false;
      };

      input.addEventListener("input", renderResults);
      input.addEventListener("focus", () => { if (input.value.trim()) renderResults(); });
      input.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
          dropdown.hidden = true;
          input.blur();
        } else if (e.key === "Enter") {
          const first = dropdown.querySelector(".global-search-item");
          if (first) {
            e.preventDefault();
            window.location.href = first.href;
          }
        }
      });

      document.addEventListener("click", (e) => {
        if (!wrap.contains(e.target)) dropdown.hidden = true;
      });
      window.addEventListener("msf:langchange", () => {
        if (!dropdown.hidden) renderResults();
      });

      if (!window.__verdantGlobalSearchShortcut) {
        window.__verdantGlobalSearchShortcut = true;
        document.addEventListener("keydown", (e) => {
          if (e.key === "/" && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName || "")) {
            e.preventDefault();
            input.focus();
          }
        });
      }
    },
    ensureDemoBar(container) {
      if (!container || container.querySelector(".demo-data-bar")) return;
      const bar = document.createElement("div");
      bar.className = "demo-data-bar";
      bar.id = "demo-data-notice";
      bar.setAttribute("role", "note");
      bar.dataset.kn = "ಡೆಮೋ ಆ್ಯಪ್ · ಇಲ್ಲಿನ ಸಂಖ್ಯೆಗಳು ಮಾದರಿ ಮಾತ್ರ, ನಿಜವಾದ ಜಮೀನಿನ ಮಾಹಿತಿ ಅಲ್ಲ";
      bar.textContent = "Demo app · numbers shown here are sample data, not real farm readings";
      container.prepend(bar);
    },
    ensureModuleSwitchBar(container, ownerMod, activeMod, currentRel) {
      if (!container || container.querySelector(".module-switch-bar")) return;
      const bar = document.createElement("div");
      bar.className = "module-switch-bar";
      bar.id = "module-switch-bar";
      bar.setAttribute("role", "status");
      if (container.classList.contains("agrix-window")) {
        bar.classList.add("is-dark");
      }

      const text = document.createElement("span");
      text.className = "module-switch-text";
      text.dataset.kn = `ಈ ಪುಟವು ${ownerMod.knName} ಗೆ ಸೇರಿದೆ. ಮಾಡ್ಯೂಲ್ ಬದಲಾಯಿಸುವುದೇ?`;
      text.textContent = `This page belongs to ${ownerMod.name}. Switch module?`;

      const actions = document.createElement("div");
      actions.className = "module-switch-actions";

      const switchBtn = document.createElement("a");
      switchBtn.className = "module-switch-btn";
      switchBtn.href = `${ROOT_PREFIX}${ownerMod.portalHref}?next=${encodeURIComponent(currentRel)}`;
      switchBtn.dataset.kn = `${ownerMod.knShortName} ಪೋರ್ಟಲ್‌ಗೆ ಹೋಗಿ →`;
      switchBtn.textContent = `Switch to ${ownerMod.shortName} →`;

      const stayBtn = document.createElement("a");
      stayBtn.className = "module-stay-link";
      stayBtn.href = `${ROOT_PREFIX}${activeMod.homeHref}`;
      stayBtn.dataset.kn = `${activeMod.knShortName} ಗೆ ಹಿಂತಿರುಗಿ`;
      stayBtn.textContent = `Back to ${activeMod.shortName}`;

      actions.appendChild(switchBtn);
      actions.appendChild(stayBtn);
      bar.appendChild(text);
      bar.appendChild(actions);

      const demoBar = container.querySelector(".demo-data-bar");
      if (demoBar && demoBar.nextSibling) {
        demoBar.parentNode.insertBefore(bar, demoBar.nextSibling);
      } else if (demoBar) {
        demoBar.parentNode.appendChild(bar);
      } else {
        container.prepend(bar);
      }
    },
    signOutCurrentModule() {
      const mod = window.AgriModules.getActiveModule();
      const target = mod && mod.id !== "all" && mod.portalHref
        ? `${ROOT_PREFIX}${mod.portalHref}`
        : `${ROOT_PREFIX}login.html`;
      sessionStorage.removeItem("verdant_logged_in");
      sessionStorage.removeItem("verdant_user_name");
      sessionStorage.removeItem("verdant_user_email");
      sessionStorage.removeItem("msf_module");
      window.location.href = target;
    },
    ensureAppFooter(mainEl) {
      if (!mainEl || mainEl.querySelector(".app-footer")) return;
      const mod = window.AgriModules.getActiveModule();
      const footer = document.createElement("footer");
      footer.className = "app-footer";

      const note = document.createElement("span");
      note.dataset.kn = `${mod.knName} · ಮಲೆನಾಡು ಸ್ಮಾರ್ಟ್ ಫಾರ್ಮ್ಸ್`;
      note.textContent = `${mod.name} · Malnad Smart Farms`;

      const actions = document.createElement("div");
      actions.className = "app-footer-actions";

      const companyLink = document.createElement("a");
      companyLink.className = "secondary-action";
      companyLink.href = `${ROOT_PREFIX}${mod.companyHref}`;
      companyLink.dataset.kn = mod.companyLinkKn;
      companyLink.textContent = mod.companyLinkEn;

      const signOutBtn = document.createElement("button");
      signOutBtn.type = "button";
      signOutBtn.className = "secondary-action app-footer-signout";
      signOutBtn.dataset.kn = "ಸೈನ್ ಔಟ್";
      signOutBtn.textContent = "Sign Out";
      signOutBtn.addEventListener("click", () => this.signOutCurrentModule());

      actions.appendChild(companyLink);
      actions.appendChild(signOutBtn);
      footer.appendChild(note);
      footer.appendChild(actions);
      mainEl.appendChild(footer);
    },
    setupMobileDrawer(sidebar) {
      if (!sidebar || document.getElementById("mobile-app-bar")) return;
      const layout = sidebar.closest(".layout");
      if (!layout) return;
      const mod = window.AgriModules.getActiveModule();

      const bar = document.createElement("div");
      bar.className = "mobile-app-bar";
      bar.id = "mobile-app-bar";
      bar.innerHTML = `
        <button type="button" class="mobile-menu-btn" id="app-menu-btn" aria-label="Open menu" aria-expanded="false" aria-controls="app-sidebar">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true">
            <line x1="4" y1="7" x2="20" y2="7"></line>
            <line x1="4" y1="12" x2="20" y2="12"></line>
            <line x1="4" y1="17" x2="20" y2="17"></line>
          </svg>
        </button>
        <a class="mobile-app-brand" href="${ROOT_PREFIX}${mod.homeHref}" data-kn="${this.escapeHtml(mod.knName)}">${this.escapeHtml(mod.name)}</a>
        ${AgriI18n.createToggleHtml()}
      `;

      sidebar.id = "app-sidebar";
      sidebar.setAttribute("aria-label", `${mod.name} navigation menu`);

      const closeBtn = document.createElement("button");
      closeBtn.type = "button";
      closeBtn.className = "sidebar-close-btn";
      closeBtn.id = "app-sidebar-close";
      closeBtn.setAttribute("aria-label", "Close menu");
      closeBtn.textContent = "×";
      sidebar.prepend(closeBtn);

      const backdrop = document.createElement("div");
      backdrop.className = "sidebar-backdrop";
      backdrop.id = "sidebar-backdrop";

      layout.parentNode.insertBefore(bar, layout);
      document.body.appendChild(backdrop);

      const menuBtn = bar.querySelector("#app-menu-btn");
      const setOpen = (open) => {
        sidebar.classList.toggle("is-open", open);
        backdrop.classList.toggle("is-open", open);
        document.body.classList.toggle("drawer-open", open);
        menuBtn.setAttribute("aria-expanded", String(open));
      };

      menuBtn.addEventListener("click", () => setOpen(!sidebar.classList.contains("is-open")));
      closeBtn.addEventListener("click", () => setOpen(false));
      backdrop.addEventListener("click", () => setOpen(false));
      sidebar.addEventListener("click", (e) => {
        if (e.target.closest("a.cat-nav-item")) setOpen(false);
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && sidebar.classList.contains("is-open")) setOpen(false);
      });
    },
    setupBackLabel() {
      const backLink = document.getElementById("back-link");
      if (!backLink) return;
      backLink.classList.add("back-mobile-short");
      backLink.dataset.fullText = backLink.textContent.trim();
      backLink.setAttribute("aria-label", backLink.dataset.fullText);
    },
    // App home for the main login: big tiles, one per module; the farming dashboard content is hidden here.
    showModuleLauncher() {
      const esc = (t) => window.AgriHelpers.escapeHtml(t);
      const sub = document.querySelector(".agrix-subhead");
      if (!sub || document.getElementById("module-launcher")) return;
      let el = sub.nextElementSibling;
      while (el) { if (el.tagName !== "SCRIPT") el.style.display = "none"; el = el.nextElementSibling; }
      const title = sub.querySelector("h1");
      if (title) { title.textContent = "Choose a Module"; title.setAttribute("data-kn", "ಒಂದು ವಿಭಾಗ ಆಯ್ಕೆಮಾಡಿ"); }
      const tiles = ["farming", "dairy", "smartmeter", "vertical", "robotics"].map((id) => {
        const m = window.AgriModules.getModule(id);
        return `<a class="module-tile" href="${m.homeHref}?module=${id}" style="--tile-accent:${m.accent};--tile-soft:${m.accentSoft}">
          <span class="module-tile-icon" aria-hidden="true">${m.icon}</span>
          <strong data-kn="${esc(m.knName)}">${esc(m.name)}</strong>
          <span class="module-tile-desc" data-kn="${esc(m.cardDescKn)}">${esc(m.cardDesc)}</span>
          <span class="module-tile-go" data-kn="ತೆರೆಯಿರಿ →">Open →</span></a>`;
      }).join("");
      const sec = document.createElement("section");
      sec.id = "module-launcher"; sec.setAttribute("aria-label", "Modules");
      sec.innerHTML = `<style>
        #module-launcher{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:18px;margin:8px 0 28px}
        .module-tile{display:flex;flex-direction:column;gap:8px;padding:22px;border-radius:16px;background:#fff;color:#1c2321;text-decoration:none;
          border-top:5px solid var(--tile-accent);box-shadow:0 6px 18px rgba(15,61,46,.10);min-height:180px;transition:transform .15s}
        .module-tile:hover,.module-tile:focus-visible{transform:translateY(-3px);outline:3px solid var(--tile-soft)}
        .module-tile-icon{font-size:34px;width:56px;height:56px;display:grid;place-items:center;border-radius:14px;background:var(--tile-soft)}
        .module-tile strong{font-size:1.15rem}.module-tile-desc{font-size:.95rem;color:#4b5563;flex:1}
        .module-tile-go{font-weight:700;color:var(--tile-accent)}</style>${tiles}`;
      sub.after(sec);
    },
    // Smart Farming home: every sub-module, in the same dark-glass style as the dashboard cards.
    showFarmingModules() {
      const esc = (t) => window.AgriHelpers.escapeHtml(t);
      const sub = document.querySelector(".agrix-subhead");
      if (!sub || document.getElementById("farm-modules")) return;
      const cats = window.AgriModules.getScopedCategories("farming");
      const totalSubs = cats.reduce((n, c) => n + c.subCategories.length, 0);
      const totalCrops = cats.reduce((n, c) => n + c.subCategories.reduce((m, sc) => m + sc.crops.length, 0), 0);
      const tools = [
        ["app/land-registry.html?crop=all", "📋", "Land Registry", "ಜಮೀನು ನೋಂದಣಿ"],
        ["app/land-plan.html", "🗺️", "Land Plan", "ಜಮೀನು ಯೋಜನೆ"],
        ["app/areca.html", "🌴", "Areca", "ಅಡಿಕೆ"],
        ["app/honey.html", "🍯", "Honey", "ಜೇನು"],
        ["app/crops.html?cat=all", "🌍", "All Crops", "ಎಲ್ಲಾ ಬೆಳೆಗಳು"]
      ].map((t) => `<a class="fm-tool" href="${t[0]}"><span class="fm-tool-ic" aria-hidden="true">${t[1]}</span><span data-kn="${esc(t[3])}">${esc(t[2])}</span></a>`).join("");
      const cards = cats.map((cat) => {
        const n = cat.subCategories.reduce((m, sc) => m + sc.crops.length, 0);
        const chips = cat.subCategories.map((sc) => `<a class="fm-chip" href="app/crops.html?cat=${cat.id}&sub=${sc.id}">
            <span aria-hidden="true">${sc.icon || cat.icon}</span><span class="fm-chip-name" data-kn="${esc(sc.localName || sc.name)}">${esc(sc.name.split(" (")[0])}</span>
            <span class="fm-chip-n">${sc.crops.length}</span></a>`).join("");
        return `<article class="fm-card">
          <a class="fm-card-head" href="app/category.html?cat=${cat.id}">
            <span class="fm-card-ic" aria-hidden="true">${cat.icon}</span>
            <span class="fm-card-tt"><strong data-kn="${esc(cat.localName.split(" •")[0])}">${esc(cat.name.split(" (")[0])}</strong>
            <small><span>${cat.subCategories.length}</span> <span data-kn="ಉಪ-ವಿಭಾಗ">sub-modules</span> · <span>${n}</span> <span data-kn="ಬೆಳೆಗಳು">crops</span></small></span>
            <span class="fm-open" aria-hidden="true">↗</span></a>
          <div class="fm-chips">${chips}</div></article>`;
      }).join("");
      const sec = document.createElement("section");
      sec.id = "farm-modules"; sec.setAttribute("aria-label", "Smart Farming modules");
      sec.innerHTML = `<style>
        #farm-modules{margin:4px 0 26px;color:#fff}
        .fm-top{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:12px;margin-bottom:14px}
        .fm-top h2{margin:0;font-size:1.25rem;color:#fff}.fm-top p{margin:4px 0 0;color:rgba(255,255,255,.7);font-size:.92rem}
        .fm-stats{display:flex;gap:10px}.fm-stat{background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16);border-radius:14px;padding:8px 14px;text-align:center}
        .fm-stat b{display:block;font-size:1.25rem;color:#d4f34b}.fm-stat span{font-size:.75rem;color:rgba(255,255,255,.72)}
        .fm-tools{display:grid;grid-template-columns:repeat(5,1fr);gap:12px;margin-bottom:16px}
        .fm-tool{display:flex;align-items:center;gap:10px;padding:12px 14px;border-radius:16px;text-decoration:none;color:#fff;font-weight:600;
          background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16);transition:background .15s,transform .15s}
        .fm-tool:hover,.fm-tool:focus-visible{background:linear-gradient(135deg,#d4f34b,#8cd644);color:#081c13;transform:translateY(-2px)}
        .fm-tool-ic{font-size:20px;width:38px;height:38px;display:grid;place-items:center;border-radius:12px;background:rgba(255,255,255,.12);flex:none}
        .fm-cards{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
        .fm-card{background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16);border-radius:22px;padding:18px;box-shadow:inset 0 1px 0 rgba(255,255,255,.1);
          display:flex;flex-direction:column;gap:14px}
        .fm-card-head{display:flex;align-items:center;gap:12px;text-decoration:none;color:#fff}
        .fm-card-ic{font-size:26px;width:50px;height:50px;display:grid;place-items:center;border-radius:15px;background:rgba(212,243,75,.16);flex:none}
        .fm-card-tt{display:flex;flex-direction:column;flex:1;min-width:0}.fm-card-tt strong{font-size:1.05rem}.fm-card-tt small{color:rgba(255,255,255,.7)}
        .fm-open{width:32px;height:32px;display:grid;place-items:center;border-radius:50%;background:#d4f34b;color:#081c13;font-weight:800;flex:none}
        .fm-card-head:hover strong{text-decoration:underline}
        .fm-chips{display:flex;flex-wrap:wrap;gap:8px}
        .fm-chip{display:inline-flex;align-items:center;gap:6px;padding:7px 10px;border-radius:999px;text-decoration:none;color:#fff;font-size:.88rem;
          background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.14);transition:background .12s}
        .fm-chip:hover,.fm-chip:focus-visible{background:rgba(212,243,75,.22);border-color:#d4f34b}
        .fm-chip-n{background:rgba(255,255,255,.16);border-radius:999px;padding:1px 7px;font-size:.75rem;font-weight:700}
        @media(max-width:1100px){.fm-cards{grid-template-columns:repeat(2,1fr)}.fm-tools{grid-template-columns:repeat(3,1fr)}}
        @media(max-width:640px){.fm-cards{grid-template-columns:1fr}.fm-tools{grid-template-columns:repeat(2,1fr)}.fm-stats{width:100%}.fm-stat{flex:1}}</style>
        <div class="fm-top"><div><h2 data-kn="ಸ್ಮಾರ್ಟ್ ಫಾರ್ಮಿಂಗ್ ವಿಭಾಗಗಳು">Smart Farming Modules</h2>
          <p data-kn="ಯಾವುದೇ ವಿಭಾಗ ಅಥವಾ ಉಪ-ವಿಭಾಗ ಒತ್ತಿ ತೆರೆಯಿರಿ.">Tap any module or sub-module to open it.</p></div>
          <div class="fm-stats"><div class="fm-stat"><b>${cats.length}</b><span data-kn="ವಿಭಾಗಗಳು">Modules</span></div>
          <div class="fm-stat"><b>${totalSubs}</b><span data-kn="ಉಪ-ವಿಭಾಗಗಳು">Sub-modules</span></div>
          <div class="fm-stat"><b>${totalCrops}</b><span data-kn="ಬೆಳೆ ಮಾರ್ಗದರ್ಶಿ">Crop guides</span></div></div></div>
        <div class="fm-tools">${tools}</div><div class="fm-cards">${cards}</div>`;
      sub.after(sec);
    },
    // Android-style bottom bar on phones (app pages only): Home, this module, Search, Menu.
    addBottomBar(mod, currentPage) {
      if (document.getElementById("msf-bottom")) return;
      const homeHref = `${ROOT_PREFIX}app/modules.html?module=all`;
      const modHref = mod.id === "all" ? homeHref : `${ROOT_PREFIX}${mod.homeHref}`;
      const onHome = currentPage === "modules.html";
      const onMod = !onHome && modHref.endsWith(currentPage);
      const bar = document.createElement("nav");
      bar.id = "msf-bottom"; bar.setAttribute("aria-label", "App navigation");
      bar.innerHTML = `<style>
        #msf-bottom{display:none}
        @media(max-width:760px){
          #msf-bottom{display:grid;grid-template-columns:repeat(4,1fr);position:fixed;left:0;right:0;bottom:0;z-index:900;
            background:rgba(7,26,17,.96);backdrop-filter:blur(12px);border-top:1px solid rgba(255,255,255,.12);padding:6px 4px calc(6px + env(safe-area-inset-bottom))}
          #msf-bottom a,#msf-bottom button{display:flex;flex-direction:column;align-items:center;gap:2px;padding:6px 0;border:0;background:none;color:rgba(255,255,255,.72);
            font:600 .7rem/1.1 inherit;text-decoration:none;border-radius:14px;cursor:pointer}
          #msf-bottom .ic{font-size:1.25rem;width:48px;height:28px;display:grid;place-items:center;border-radius:999px}
          #msf-bottom .on{color:#fff}#msf-bottom .on .ic{background:rgba(212,243,75,.22)}
          body{padding-bottom:76px}
        }</style>
        <a href="${homeHref}" class="${onHome ? "on" : ""}"><span class="ic" aria-hidden="true">🏠</span><span data-kn="ಮುಖಪುಟ">Home</span></a>
        <a href="${modHref}" class="${onMod ? "on" : ""}"><span class="ic" aria-hidden="true">${mod.id === "all" ? "🧩" : mod.icon}</span><span data-kn="${window.AgriHelpers.escapeHtml(mod.id === "all" ? "ವಿಭಾಗಗಳು" : mod.knShortName)}">${window.AgriHelpers.escapeHtml(mod.id === "all" ? "Modules" : mod.shortName)}</span></a>
        <button type="button" data-act="search"><span class="ic" aria-hidden="true">🔍</span><span data-kn="ಹುಡುಕಿ">Search</span></button>
        <button type="button" data-act="menu"><span class="ic" aria-hidden="true">☰</span><span data-kn="ಮೆನು">Menu</span></button>`;
      bar.querySelector('[data-act="search"]').addEventListener("click", () => {
        const inp = document.querySelector('.topbar input[type="search"], .topbar input[type="text"], input[placeholder^="Search"]');
        if (inp) { inp.scrollIntoView({ block: "center" }); inp.focus(); }
      });
      bar.querySelector('[data-act="menu"]').addEventListener("click", () => {
        const b = document.getElementById("app-menu-btn") || document.getElementById("dash-menu-btn");
        if (b) b.click();
      });
      document.body.appendChild(bar);
    },
    initShell(activeKey) {
      const currentPage = window.location.pathname.split("/").pop() || "dashboard.html";
      const currentRel = IN_APP
        ? `app/${currentPage}${window.location.search}`
        : `${currentPage}${window.location.search}`;
      const ownerModId = window.AgriModules.getOwnerModuleForPage(currentPage, window.location.search);
      if (sessionStorage.getItem("verdant_logged_in") !== "1") {
        const portalModId = ownerModId || "farming";
        const portalMod = window.AgriModules.getModule(portalModId);
        const portalPath = portalMod && portalMod.portalHref ? portalMod.portalHref : "portals/login-farming.html";
        window.location.replace(`${ROOT_PREFIX}${portalPath}?next=${encodeURIComponent(currentRel)}`);
        return;
      }

      const mod = window.AgriModules.getActiveModule();
      const ownerMod = ownerModId ? window.AgriModules.getModule(ownerModId) : null;
      document.body.dataset.module = mod.id;
      this.addBottomBar(mod, currentPage);
      if (currentPage === "dashboard.html" && mod.id === "all") { window.location.replace(`${ROOT_PREFIX}app/modules.html`); return; }
      if (currentPage === "dashboard.html" && mod.id === "farming") { window.location.replace(`${ROOT_PREFIX}app/farming.html`); return; }
      document.documentElement.style.setProperty("--module-accent", mod.accent);
      document.documentElement.style.setProperty("--module-accent-soft", mod.accentSoft);

      // Update document title to start with the active module name
      if (mod.id !== "all") {
        const cleanTitle = document.title.replace(/^(Malnad Smart Farms App|Dairy Farm App|Smart Meter App|Vertical & Polyhouse App|Robotics Fleet App|Smart Farming App)\s*[—-]\s*/i, "");
        document.title = cleanTitle ? `${mod.name} — ${cleanTitle}` : mod.name;
      }

      const storedName = sessionStorage.getItem("verdant_user_name") || "Demo Grower";
      const storedEmail = sessionStorage.getItem("verdant_user_email") || "you@example.com";
      const initials = storedName
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((p) => p[0].toUpperCase())
        .join("") || "DG";

      const nameEl = document.getElementById("user-name");
      const emailEl = document.getElementById("user-email");
      const avatarEl = document.getElementById("user-avatar");
      const greetEl = document.getElementById("welcome-heading");

      if (nameEl) nameEl.textContent = storedName;
      if (emailEl) emailEl.textContent = storedEmail;
      if (avatarEl) avatarEl.textContent = initials;
      if (greetEl) greetEl.textContent = `Welcome back, ${storedName.split(" ")[0]}`;

      // Brand labels in sidebar / topbar start with the module name
      document.querySelectorAll(".brand").forEach((a) => {
        a.setAttribute("href", `${ROOT_PREFIX}${mod.homeHref}`);
        const span = a.querySelector("span");
        if (span) {
          span.textContent = mod.name;
          span.dataset.kn = mod.knName;
        }
      });
      document.querySelectorAll(".agrix-brand").forEach((a) => {
        a.setAttribute("href", `${ROOT_PREFIX}${mod.homeHref}`);
        const span = a.querySelector("span");
        if (span) {
          span.textContent = mod.name;
          span.dataset.kn = mod.knName;
        }
      });

      // Update sidebar footer card copy to match active module
      document.querySelectorAll(".sidebar-card").forEach((card) => {
        const titleEl = card.querySelector(".sidebar-card-title");
        const descEl = card.querySelector("p");
        if (titleEl) {
          titleEl.textContent = mod.shortName;
          titleEl.dataset.kn = mod.knShortName;
        }
        if (descEl && mod.cardDesc) {
          descEl.textContent = mod.cardDesc;
          descEl.dataset.kn = mod.cardDescKn;
        }
      });

      // Normalize breadcrumb so its first item is the active module name
      document.querySelectorAll(".breadcrumb").forEach((bc) => {
        const firstLink = bc.querySelector("a.crumb-link");
        if (firstLink && mod.id !== "all") {
          firstLink.href = `${ROOT_PREFIX}${mod.homeHref}`;
          firstLink.textContent = mod.name;
          firstLink.dataset.kn = mod.knName;
        }
      });

      // Inject subtle module badge inside greeting / subhead when scoped
      if (mod.id !== "all") {
        const greeting = document.querySelector(".greeting");
        if (greeting && !greeting.querySelector(".module-active-badge")) {
          const badge = document.createElement("div");
          badge.className = "module-active-badge";
          badge.dataset.kn = `${mod.icon} ${mod.knName}`;
          badge.textContent = `${mod.icon} ${mod.name}`;
          greeting.prepend(badge);
        }
      }

      const sidebar = document.querySelector(".sidebar");
      const mainEl = document.querySelector(".main") || document.querySelector(".agrix-window");

      const nav = document.getElementById("sidebar-categories");
      if (nav) {
        const prevLabel = nav.previousElementSibling;
        if (prevLabel && prevLabel.classList.contains("sidebar-label")) {
          prevLabel.textContent = mod.shortName;
          prevLabel.dataset.kn = mod.knShortName;
        }
        nav.innerHTML = window.AgriModules.buildSidebarHtml(mod.id, activeKey, currentPage);
        nav.querySelectorAll("[data-module-signout]").forEach((btn) => {
          btn.addEventListener("click", () => this.signOutCurrentModule());
        });
      }

      if (sidebar) {
        const brandEl = sidebar.querySelector(".brand");
        if (brandEl && !sidebar.querySelector(".sidebar-lang-wrap")) {
          const langWrap = document.createElement("div");
          langWrap.className = "sidebar-lang-wrap";
          langWrap.innerHTML = AgriI18n.createToggleHtml();
          brandEl.after(langWrap);
        }
        this.setupMobileDrawer(sidebar);
      }

      // Mount static demo notice bar at top of content (never covers cards)
      if (mainEl) {
        const subhead = mainEl.querySelector(".agrix-subhead");
        if (subhead) {
          if (!mainEl.querySelector(".demo-data-bar")) {
            const bar = document.createElement("div");
            bar.className = "demo-data-bar is-dark";
            bar.id = "demo-data-notice";
            bar.setAttribute("role", "note");
            bar.dataset.kn = "ಡೆಮೋ ಆ್ಯಪ್ · ಇಲ್ಲಿನ ಸಂಖ್ಯೆಗಳು ಮಾದರಿ ಮಾತ್ರ, ನಿಜವಾದ ಜಮೀನಿನ ಮಾಹಿತಿ ಅಲ್ಲ";
            bar.textContent = "Demo app · numbers shown here are sample data, not real farm readings";
            subhead.before(bar);
          }
        } else {
          this.ensureDemoBar(mainEl);
        }

        // Cross-module URL guard banner (Task 6 requirement 4)
        if (mod.id !== "all" && ownerMod && ownerMod.id !== mod.id) {
          this.ensureModuleSwitchBar(mainEl, ownerMod, mod, currentRel);
        }

        this.ensureAppFooter(mainEl);
      }

      // Mount global top-bar search scoped to active module
      const topbarActions = document.querySelector(".topbar-actions") || document.querySelector(".agrix-right-tools");
      if (topbarActions) {
        this.mountGlobalSearch(topbarActions);
        if (!sidebar && !topbarActions.querySelector(".app-lang-toggle")) {
          const holder = document.createElement("div");
          holder.innerHTML = AgriI18n.createToggleHtml();
          topbarActions.prepend(holder.firstElementChild);
        }
      }

      this.setupBackLabel();
      AgriI18n.bindToggles();
      AgriI18n.applyDOM();

      const logoutBtn = document.getElementById("logout-btn");
      if (logoutBtn && !logoutBtn.dataset.logoutBound) {
        logoutBtn.dataset.logoutBound = "1";
        logoutBtn.addEventListener("click", () => this.signOutCurrentModule());
      }
    },
    initLandTabs(defaultTab) {
      const activate = (tabName) => {
        document.querySelectorAll("[data-tab-btn]").forEach((btn) => {
          btn.classList.toggle("active", btn.dataset.tabBtn === tabName);
        });
        document.querySelectorAll("[data-tab-panel]").forEach((panel) => {
          const show = tabName === "all" || panel.dataset.tabPanel === tabName;
          panel.classList.toggle("hidden", !show);
        });
      };

      document.querySelectorAll("[data-tab-btn]").forEach((btn) => {
        btn.addEventListener("click", () => activate(btn.dataset.tabBtn));
      });
      document.querySelectorAll("[data-open-tab]").forEach((btn) => {
        btn.addEventListener("click", () => activate(btn.dataset.openTab));
      });
      activate(defaultTab || "details");
    },
    renderRegisteredInfoGrid(containerId, items) {
      const el = document.getElementById(containerId);
      if (!el) return;
      el.innerHTML = items
        .map(
          (item) => `
            <div class="agro-item">
              <div class="agro-label">${this.escapeHtml(item.label)}</div>
              <div class="agro-val">${this.escapeHtml(item.val || "—")}</div>
            </div>
          `
        )
        .join("");
    },
    escapeHtml(str) {
      return String(str ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    }
  };

  const INTERCROP_POOLS = {
    plantation: [
      { id: "pepper", name: "Black Pepper (ಕರಿಮೆಣಸು)", variety: "Panniyur-1 / Karimunda", densityPerAcre: 200, unit: "vines", yieldPerUnitKg: 1.5, detail: "Trained on Coconut/Areca trunks or shade trees; adds high-value spice yield." },
      { id: "cocoa", name: "Cocoa (ಕೋಕೋ)", variety: "VTLCC-1 / Forastero", densityPerAcre: 200, unit: "trees", yieldPerUnitKg: 2.2, detail: "Thrives under 45–55% plantation shade in alternate inter-rows." },
      { id: "banana", name: "Banana (ಬಾಳೆ)", variety: "Yelakki / Grand Naine", densityPerAcre: 200, unit: "plants", yieldPerUnitKg: 15, detail: "Provides early cash flow and protective micro-climate in interspaces." },
      { id: "pineapple", name: "Pineapple (ಅನಾನಸ್)", variety: "Kew / Mauritius", densityPerAcre: 1400, unit: "suckers", yieldPerUnitKg: 1.3, detail: "Paired trench rows suppress weeds and prevent slope soil erosion." },
      { id: "turmeric_ginger", name: "Turmeric / Ginger (ಅರಿಶಿನ/ಶುಂಠಿ)", variety: "Prathibha / Varada", densityPerAcre: 1, unit: "ac beds", yieldPerUnitKg: 4200, detail: "Raised inter-row beds thrive in filtered plantation shade." }
    ],
    orchard: [
      { id: "cowpea", name: "Vegetable Cowpea / Moong (ಅಲಸಂದೆ/ಹೆಸರು)", variety: "Pusa Vishal / Arka Garima", densityPerAcre: 8, unit: "kg seed", yieldPerUnitKg: 55, detail: "Fixes atmospheric nitrogen in orchard basins and suppresses summer weeds." },
      { id: "turmeric_ginger", name: "Turmeric / Ginger (ಅರಿಶಿನ/ಶುಂಠಿ)", variety: "Prathibha / Rio-de-Janeiro", densityPerAcre: 1, unit: "ac beds", yieldPerUnitKg: 3800, detail: "Shade-tolerant rhizomes grown cleanly between wide fruit tree rows." },
      { id: "marigold", name: "Marigold (ಚೆಂಡು ಹೂ)", variety: "Pusa Narangi", densityPerAcre: 4500, unit: "plants", yieldPerUnitKg: 0.45, detail: "Attracts pollinators for fruit set and repels root-knot nematodes." },
      { id: "onion", name: "Red Onion / Garlic (ಈರುಳ್ಳಿ/ಬೆಳ್ಳುಳ್ಳಿ)", variety: "Bhima Super", densityPerAcre: 1, unit: "ac strips", yieldPerUnitKg: 3200, detail: "Shallow-rooted strips fit young 1–5 year orchards without root competition." },
      { id: "papaya", name: "Papaya (ಪಪ್ಪಾಯಿ)", variety: "Red Lady 786", densityPerAcre: 180, unit: "plants", yieldPerUnitKg: 28, detail: "Short-duration filler fruit crop in wide-spaced Mango/Sapota blocks." }
    ],
    vegetables: [
      { id: "marigold", name: "Marigold Trap Crop (ಚೆಂಡು ಹೂ)", variety: "Pusa Narangi", densityPerAcre: 1200, unit: "border plants", yieldPerUnitKg: 0.4, detail: "Every 16th row or border traps fruit borers and suppresses root nematodes." },
      { id: "coriander", name: "Coriander / Greens (ಕೊತ್ತಂಬರಿ)", variety: "Arka Isha", densityPerAcre: 4, unit: "kg seed", yieldPerUnitKg: 350, detail: "Fast 35-day leafy harvest between wider Tomato/Brinjal/Chilli beds." },
      { id: "onion_garlic", name: "Garlic / Spring Onion (ಬೆಳ್ಳುಳ್ಳಿ)", variety: "Agrifound White", densityPerAcre: 1, unit: "ac inter-row", yieldPerUnitKg: 1400, detail: "Pungent root exudates naturally deter thrips and aphids." },
      { id: "radish", name: "Radish / Carrot (ಮೂಲಂಗಿ)", variety: "Pusa Chetki", densityPerAcre: 2, unit: "kg seed", yieldPerUnitKg: 1100, detail: "Quick 40-day root crop along raised bed edges before main canopy closes." }
    ],
    cereals_millets: [
      { id: "tur", name: "Red Gram / Tur (ತೊಗರಿ)", variety: "TS-3R / ICPH-2671", densityPerAcre: 2, unit: "kg seed", yieldPerUnitKg: 160, detail: "Classic Karnataka Akkadi / strip intercrop (6:1 or 8:1) in Ragi, Jowar & Maize." },
      { id: "moong_urad", name: "Green / Black Gram (ಹೆಸರು/ಉದ್ದು)", variety: "Pusa Vishal / T-9", densityPerAcre: 4, unit: "kg seed", yieldPerUnitKg: 75, detail: "65-day legume enriches soil nitrogen between Maize/Jowar rows." },
      { id: "field_bean", name: "Avare / Dolichos Bean (ಅವರೆ)", variety: "HA-4", densityPerAcre: 3, unit: "kg seed", yieldPerUnitKg: 140, detail: "Traditional Ragi–Avare companion system boosts protein & fodder." },
      { id: "mustard_border", name: "Mustard / Linseed (ಸಾಸಿವೆ)", variety: "RH-749", densityPerAcre: 1.5, unit: "kg seed", yieldPerUnitKg: 180, detail: "9:1 row intercrop in Rabi Wheat maximizes winter moisture & profit." }
    ],
    pulses_oilseeds: [
      { id: "groundnut_tur", name: "Red Gram + Groundnut (ತೊಗರಿ + ಶೇಂಗಾ)", variety: "TS-3R + TMV-2", densityPerAcre: 2, unit: "kg seed", yieldPerUnitKg: 180, detail: "6:1 Groundnut–Tur strip cropping reduces weather risk and doubles returns." },
      { id: "chickpea_mustard", name: "Mustard / Safflower Strip (ಸಾಸಿವೆ)", variety: "Pusa Bold / A-1", densityPerAcre: 1.5, unit: "kg seed", yieldPerUnitKg: 190, detail: "Rabi Chickpea + Mustard (4:1) optimizes sunlight and traps pod borers." },
      { id: "soybean_maize", name: "Maize / Sorghum Border (ಮೆಕ್ಕೆಜೋಳ)", variety: "HQPM-1", densityPerAcre: 3, unit: "kg seed", yieldPerUnitKg: 260, detail: "Acts as windbreak and bird-perch in Soybean/Groundnut plots." },
      { id: "sunflower_pulse", name: "Green Gram / Sesame (ಹೆಸರು/ಎಳ್ಳು)", variety: "Samrat", densityPerAcre: 3, unit: "kg seed", yieldPerUnitKg: 85, detail: "Covers ground early between wider Sunflower rows." }
    ],
    commercial: [
      { id: "moong_cane", name: "Green / Black Gram (ಹೆಸರು/ಉದ್ದು)", variety: "Pusa Vishal", densityPerAcre: 5, unit: "kg seed", yieldPerUnitKg: 65, detail: "Grown in 120 cm paired-row Sugarcane or Cotton interspaces for first 70 days." },
      { id: "onion_cane", name: "Onion / Potato (ಈರುಳ್ಳಿ/ಆಲೂಗಡ್ಡೆ)", variety: "Bhima Super / Kufri Jyoti", densityPerAcre: 1, unit: "ac inter-row", yieldPerUnitKg: 2800, detail: "Autumn-planted Sugarcane + Onion/Potato adds bonus harvest without yield loss." },
      { id: "marigold", name: "Marigold / Okra Trap (ಚೆಂಡು ಹೂ)", variety: "Pusa Narangi", densityPerAcre: 1000, unit: "plants", yieldPerUnitKg: 0.4, detail: "Border/inter-strip traps Cotton bollworms and improves IPM control." },
      { id: "pepper_shade", name: "Black Pepper / Silver Oak Shade (ಕರಿಮೆಣಸು)", variety: "Panniyur-1", densityPerAcre: 120, unit: "vines", yieldPerUnitKg: 1.4, detail: "Trained on shade trees inside Coffee/Tea estates for dual spice income." }
    ],
    zaid_fodder: [
      { id: "cowpea_fodder", name: "Fodder Cowpea (ಮೇವಿನ ಅಲಸಂದೆ)", variety: "Bundel Lobia-1", densityPerAcre: 6, unit: "kg seed", yieldPerUnitKg: 1200, detail: "High-protein legume mixed with Napier/Sorghum improves dairy milk yield." },
      { id: "coriander", name: "Coriander / Amaranthus (ಸೊಪ್ಪು)", variety: "Arka Isha", densityPerAcre: 4, unit: "kg seed", yieldPerUnitKg: 340, detail: "Quick summer leafy harvest between Watermelon/Muskmelon mulch beds." },
      { id: "lucerne_strip", name: "Lucerne / Hedge Lucerne (ಕುದುರೆ ಮೆಂತೆ)", variety: "RL-88", densityPerAcre: 4, unit: "kg seed", yieldPerUnitKg: 1600, detail: "Perennial protein strip alongside Hybrid Napier rows." }
    ]
  };

  window.AgriLandEngine = {
    STORAGE_KEY: "verdant_all_crop_lands_v2",
    parseAcres(areaStr) {
      const s = String(areaStr || "").toLowerCase();
      let acres = 0;
      const acMatch = s.match(/([\d.]+)\s*(ac|acre|acres)?/);
      if (acMatch) acres = parseFloat(acMatch[1]) || 0;
      const guntaMatch = s.match(/([\d.]+)\s*(gunta|guntas|g)/);
      if (guntaMatch && s.includes("acre")) {
        acres += (parseFloat(guntaMatch[1]) || 0) / 40;
      }
      return Math.max(0.25, acres || 2.0);
    },
    getCropAgronomyProfile(catId, subCatId, cropId) {
      if (subCatId === "plantation") {
        return {
          pool: "plantation",
          densityPerAcre: cropId === "coconut" ? 70 : cropId === "arecanut" ? 550 : cropId === "coffee" ? 1100 : 120,
          unitLabel: cropId === "coffee" ? "bushes" : "palms/trees",
          summerWaterPerAcre: cropId === "arecanut" ? 11000 : cropId === "coconut" ? 4200 : 6500,
          postWaterPerAcre: cropId === "arecanut" ? 7700 : 3200,
          fymTonsPerAcre: 4.5,
          yieldPerAcreKg: cropId === "arecanut" ? 1050 : cropId === "coffee" ? 550 : 1800
        };
      }
      if (subCatId === "fruits") {
        return {
          pool: "orchard",
          densityPerAcre: cropId === "mango" ? 45 : cropId === "banana" ? 1100 : cropId === "papaya" ? 1100 : 300,
          unitLabel: "trees/plants",
          summerWaterPerAcre: cropId === "banana" ? 14000 : 6500,
          postWaterPerAcre: cropId === "banana" ? 9500 : 4200,
          fymTonsPerAcre: 6.0,
          yieldPerAcreKg: cropId === "banana" ? 16000 : 4200
        };
      }
      if (subCatId === "vegetables" || subCatId === "flowers" || subCatId === "spices" || subCatId === "medicinal") {
        return {
          pool: subCatId === "spices" ? "plantation" : "vegetables",
          densityPerAcre: subCatId === "vegetables" ? 9000 : 12000,
          unitLabel: "plants/hills",
          summerWaterPerAcre: 9000,
          postWaterPerAcre: 6000,
          fymTonsPerAcre: 8.0,
          yieldPerAcreKg: subCatId === "vegetables" ? 8500 : 2800
        };
      }
      if (catId === "cereals") {
        const isPaddy = cropId === "paddy";
        return {
          pool: "cereals_millets",
          densityPerAcre: isPaddy ? 85000 : 45000,
          unitLabel: "hills/plants",
          summerWaterPerAcre: isPaddy ? 28000 : 7500,
          postWaterPerAcre: isPaddy ? 18000 : 4500,
          fymTonsPerAcre: 3.5,
          yieldPerAcreKg: isPaddy ? 2200 : 1400
        };
      }
      if (catId === "pulses" || catId === "oilseeds") {
        return {
          pool: "pulses_oilseeds",
          densityPerAcre: 55000,
          unitLabel: "plants",
          summerWaterPerAcre: 5500,
          postWaterPerAcre: 3500,
          fymTonsPerAcre: 2.5,
          yieldPerAcreKg: 850
        };
      }
      if (catId === "commercial") {
        return {
          pool: "commercial",
          densityPerAcre: cropId === "sugarcane" ? 16000 : 7500,
          unitLabel: cropId === "sugarcane" ? "setts" : "plants",
          summerWaterPerAcre: cropId === "sugarcane" ? 18000 : 8500,
          postWaterPerAcre: cropId === "sugarcane" ? 12000 : 5200,
          fymTonsPerAcre: 6.0,
          yieldPerAcreKg: cropId === "sugarcane" ? 42000 : 1200
        };
      }
      return {
        pool: "zaid_fodder",
        densityPerAcre: 6500,
        unitLabel: "plants/slips",
        summerWaterPerAcre: 11000,
        postWaterPerAcre: 6500,
        fymTonsPerAcre: 5.0,
        yieldPerAcreKg: 12000
      };
    },
    getIntercropsForCrop(catId, subCatId, cropId) {
      const profile = this.getCropAgronomyProfile(catId, subCatId, cropId);
      return INTERCROP_POOLS[profile.pool] || INTERCROP_POOLS.orchard;
    },
    getDefaultLands() {
      return [];
    },
    loadLands() {
      try {
        const raw = localStorage.getItem(this.STORAGE_KEY);
        if (!raw) {
          const defaults = this.getDefaultLands();
          localStorage.setItem(this.STORAGE_KEY, JSON.stringify(defaults));
          return defaults;
        }
        return JSON.parse(raw);
      } catch {
        return this.getDefaultLands();
      }
    },
    saveLands(list) {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(list));
    }
  };

  const HONEY_LAND_TYPES = [
    {
      id: "areca_coconut",
      name: "Areca / Coconut Plantation (ಅಡಿಕೆ / ತೆಂಗು ತೋಟ)",
      beeSpecies: "Apis cerana indica (ತುಡುವೆ ಜೇನು / Indian Hive Bee)",
      boxesPerAcre: 5,
      honeyKgPerBox: 11,
      pollinationBoost: "+22–30% Coconut nut set & Areca berry set",
      flora: "Coconut spadix (year-round pollen), Areca male flowers, Banana, Cocoa, Black Pepper",
      waterSetup: "Keep 2–3 shallow earthen water trays/acre with floating cork/twigs near shady palm basins.",
      shadeSetup: "Place 8-frame wooden boxes on ant-proof iron stands (oil/water cups) under 60% palm shade facing East.",
      seasonalCare: "Harvest honey Feb–May; feed 1:1 sugar syrup once every 10 days during heavy July–Aug monsoon dearth."
    },
    {
      id: "malnad_forest",
      name: "Malnad / Coffee & Forest Estate (ಮಲೆನಾಡು / ಕಾಫಿ ಎಸ್ಟೇಟ್)",
      beeSpecies: "Apis cerana indica + Tetragonula (ತುಡುವೆ ಮತ್ತು ಮುಸುರಿ ಜೇನು)",
      boxesPerAcre: 5,
      honeyKgPerBox: 13,
      pollinationBoost: "+25% Coffee & Cardamom capsule set",
      flora: "Coffee blossom, Cardamom, Silver Oak, Jamun, Soapnut, Wild Forest Flora",
      waterSetup: "Natural stream edge or shallow pebble-filled stone trough every 150 m.",
      shadeSetup: "Mount boxes 60 cm off ground on greased/water-cup stands under silver oak dappled shade.",
      seasonalCare: "Peak wild-flower honey flow Mar–May; guard against wax moth & yellow-banded hornet in monsoon."
    },
    {
      id: "fruit_orchard",
      name: "Fruit Orchard — Mango / Guava / Pomegranate (ಹಣ್ಣಿನ ತೋಟ)",
      beeSpecies: "Apis cerana indica / Apis mellifera",
      boxesPerAcre: 4,
      honeyKgPerBox: 14,
      pollinationBoost: "+25–35% Mango, Guava & Pomegranate fruit set",
      flora: "Mango panicles, Guava, Pomegranate, Papaya, Drumstick, Marigold borders",
      waterSetup: "Shallow clay water pans near drip lines with clean daily refill in summer.",
      shadeSetup: "Group hives in sets of 2–3 under orchard tree canopy away from spray drift.",
      seasonalCare: "Avoid chemical pesticide sprays during bloom; shift to evening neem spray only."
    },
    {
      id: "oilseed_field",
      name: "Open Plains — Sunflower / Mustard / Niger (ಸೂರ್ಯಕಾಂತಿ / ಸಾಸಿವೆ ಬಯಲು)",
      beeSpecies: "Apis mellifera (Italian / European Honeybee)",
      boxesPerAcre: 6,
      honeyKgPerBox: 24,
      pollinationBoost: "+30–40% Sunflower & Mustard seed filling & oil %",
      flora: "Sunflower, Yellow Mustard, Sesamum, Niger, Pongamia (Honge), Eucalyptus",
      waterSetup: "Provide shaded earthen water troughs every 100 m along field bunds.",
      shadeSetup: "Use thatched coconut-frond roof shelters over hive boxes to block midday heat (>36°C).",
      seasonalCare: "Best commercial multi-flora honey flow; add super chambers during peak flowering."
    },
    {
      id: "vegetable_flower",
      name: "Vegetable, Flower & Polyhouse Farm (ತರಕಾರಿ / ಹೂವಿನ ತೋಟ)",
      beeSpecies: "Tetragonula iridipennis (Stingless / ಮುಸುರಿ ಜೇನು) + Apis cerana",
      boxesPerAcre: 6,
      honeyKgPerBox: 4,
      pollinationBoost: "+30–45% Cucumber, Gourd, Tomato & Brinjal yield",
      flora: "Marigold, Jasmine, Cucumber, Ridge/Bitter Gourd, Onion umbels, Coriander",
      waterSetup: "Small clean pebble dishes near polyhouse vents or flower beds.",
      shadeSetup: "Hang or place compact stingless bee boxes under roof eaves or shade-net corners.",
      seasonalCare: "Stingless bees produce high-value medicinal honey and never sting farm workers."
    },
    {
      id: "dryland_scrub",
      name: "Dryland / Red Soil & Millet Belt (ಒಣಭೂಮಿ / ಸಿರಿಧಾನ್ಯ ಪ್ರದೇಶ)",
      beeSpecies: "Apis cerana indica (ತುಡುವೆ ಜೇನು)",
      boxesPerAcre: 3,
      honeyKgPerBox: 9,
      pollinationBoost: "+18–22% Red Gram (Tur), Tamarind & Drumstick pod set",
      flora: "Tamarind, Neem, Honge (Pongamia), Red Gram (Tur), Acacia, Drumstick",
      waterSetup: "Mandatory shaded water pots with floating straw in dry summer months.",
      shadeSetup: "Place under Neem/Tamarind canopy facing morning sunrise.",
      seasonalCare: "Keep 1.5 m clear around hives from ants/termites; supplement pollen substitute in May."
    }
  ];

  window.AgriHoneyEngine = {
    STORAGE_KEY: "verdant_honey_lands_v2",
    LAND_TYPES: HONEY_LAND_TYPES,
    getLandType(typeId) {
      return HONEY_LAND_TYPES.find((t) => t.id === typeId) || HONEY_LAND_TYPES[0];
    },
    inferLandTypeFromCrop(catId, subCatId, cropId) {
      if (cropId === "coffee" || cropId === "cardamom" || cropId === "pepper") return "malnad_forest";
      if (subCatId === "plantation") return "areca_coconut";
      if (subCatId === "fruits") return "fruit_orchard";
      if (catId === "oilseeds") return "oilseed_field";
      if (subCatId === "vegetables" || subCatId === "flowers" || cropId === "watermelon" || cropId === "cucumber") return "vegetable_flower";
      return "dryland_scrub";
    },
    calculatePlan(typeId, areaStr) {
      const lt = this.getLandType(typeId);
      const acres = window.AgriLandEngine.parseAcres(areaStr);
      const boxes = Math.max(2, Math.round(acres * lt.boxesPerAcre));
      const annualHoneyKg = Math.round(boxes * lt.honeyKgPerBox);
      return { landType: lt, acres, boxes, annualHoneyKg };
    },
    getDefaultHoneyLands() {
      return [];
    },
    loadHoneyLands() {
      try {
        const raw = localStorage.getItem(this.STORAGE_KEY);
        if (!raw) {
          const defaults = this.getDefaultHoneyLands();
          localStorage.setItem(this.STORAGE_KEY, JSON.stringify(defaults));
          return defaults;
        }
        return JSON.parse(raw);
      } catch {
        return this.getDefaultHoneyLands();
      }
    },
    saveHoneyLands(list) {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(list));
    }
  };

  window.AgriMonitorWidget = {
    storageKey(landId) {
      return `verdant_daily_monitor_v2_${landId}`;
    },
    getDefaultLogs() {
      return [];
    },
    loadLogs(landId, seedMoisture) {
      try {
        const key = this.storageKey(landId);
        const raw = localStorage.getItem(key);
        if (!raw) {
          const defaults = this.getDefaultLogs(seedMoisture);
          localStorage.setItem(key, JSON.stringify(defaults));
          return defaults;
        }
        return JSON.parse(raw);
      } catch {
        return this.getDefaultLogs(seedMoisture);
      }
    },
    saveLogs(landId, logs) {
      localStorage.setItem(this.storageKey(landId), JSON.stringify(logs));
    },
    escape(str) {
      return String(str ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    },
    mount({ containerId, landId, landName, seedMoisture }) {
      const root = document.getElementById(containerId);
      if (!root) return;

      const deviceId = `ESP32-${String(landId || "LAND").toUpperCase().replace(/[^A-Z0-9-]/g, "")}`;
      let logs = this.loadLogs(landId, seedMoisture);
      const todayStr = new Date().toISOString().slice(0, 10);
      let liveTimer = null;

      root.innerHTML = `
        <section class="monitor-panel" aria-label="Daily land monitoring and weather telemetry">
          <div class="panel-header" style="margin-bottom: 0;">
            <div>
              <h3 class="panel-title">📡 Live Land Monitoring, Humidity &amp; Weather Graphs</h3>
              <p class="section-sub">Track daily &amp; live field weather &amp; sensor data for <strong>${this.escape(landName)}</strong> — ready for ESP32 / LoRa hardware</p>
            </div>
            <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap;">
              <span class="hw-badge"><span class="live-dot" id="live-dot"></span>&nbsp;<span id="live-status-text">Node ${this.escape(deviceId)} • Standby</span></span>
              <button type="button" class="secondary-action live-btn" id="live-toggle-btn">▶ Start Live Monitoring</button>
              <button type="button" class="secondary-action" id="sim-hw-btn">⚡ Single Reading</button>
              <button type="button" class="secondary-action" id="export-hw-btn">⬇ Export JSON</button>
            </div>
          </div>

          <div class="stats-grid" id="mon-kpis"></div>
          <div class="monitor-advisory" id="mon-advisory"></div>

          <!-- Two Live Graphs -->
          <div class="live-graphs-grid">
            <div class="graph-card">
              <div class="graph-head">
                <span class="graph-title">Air Temperature &amp; Humidity Graph</span>
                <span class="graph-legend">
                  <span><span class="legend-dot" style="background:#e0a43b;"></span>Humidity %</span>
                  <span><span class="legend-dot" style="background:#c93b3b;"></span>Temp &deg;C</span>
                </span>
              </div>
              <svg class="graph-svg" id="graph-temp-hum" viewBox="0 0 420 195" fill="none" xmlns="http://www.w3.org/2000/svg"></svg>
            </div>

            <div class="graph-card">
              <div class="graph-head">
                <span class="graph-title">Soil Moisture &amp; Rainfall Graph</span>
                <span class="graph-legend">
                  <span><span class="legend-dot" style="background:#2e8b57;"></span>Soil Moisture %</span>
                  <span><span class="legend-dot" style="background:#3b82f6;"></span>Rain (mm)</span>
                </span>
              </div>
              <svg class="graph-svg" id="graph-soil-rain" viewBox="0 0 420 195" fill="none" xmlns="http://www.w3.org/2000/svg"></svg>
            </div>
          </div>

          <form id="mon-form">
            <div class="monitor-form">
              <div class="monitor-field">
                <label for="m-date">Date *</label>
                <input type="date" id="m-date" value="${todayStr}" required />
              </div>
              <div class="monitor-field">
                <label for="m-time">Time *</label>
                <input type="time" id="m-time" value="08:00" required />
              </div>
              <div class="monitor-field">
                <label for="m-temp">Air Temp (&deg;C) *</label>
                <input type="number" id="m-temp" step="0.1" value="28.5" required />
              </div>
              <div class="monitor-field">
                <label for="m-hum">Humidity (%) *</label>
                <input type="number" id="m-hum" min="0" max="100" value="72" required />
              </div>
              <div class="monitor-field">
                <label for="m-soil">Soil Moisture (%) *</label>
                <input type="number" id="m-soil" min="0" max="100" value="${seedMoisture || 65}" required />
              </div>
              <div class="monitor-field">
                <label for="m-rain">Rainfall (mm)</label>
                <input type="number" id="m-rain" step="0.1" min="0" value="0" />
              </div>
              <div class="monitor-field">
                <label for="m-weather">Weather Condition</label>
                <select id="m-weather">
                  <option value="Sunny">☀️ Sunny / Clear</option>
                  <option value="Partly Cloudy">⛅ Partly Cloudy</option>
                  <option value="Cloudy">☁️ Cloudy</option>
                  <option value="Morning Mist">🌫️ Morning Mist</option>
                  <option value="Light Rain">🌦️ Light Rain</option>
                  <option value="Heavy Rain">⛈️ Heavy Rain</option>
                </select>
              </div>
              <div class="monitor-field">
                <label for="m-wind">Wind (km/h) &amp; Soil pH</label>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 6px;">
                  <input type="number" id="m-wind" min="0" value="10" title="Wind km/h" />
                  <input type="number" id="m-ph" step="0.1" min="3" max="10" value="6.5" title="Soil pH" />
                </div>
              </div>
              <div class="monitor-field" style="grid-column: 1 / -1;">
                <label for="m-notes">Observation / Hardware Sensor Note</label>
                <div style="display: flex; gap: 10px; flex-wrap: wrap;">
                  <input type="text" id="m-notes" style="flex: 1; min-width: 220px;" placeholder="e.g. Morning dew heavy, drip pump ran 40 mins..." />
                  <button type="submit" class="primary-action">+ Save Daily Reading</button>
                </div>
              </div>
            </div>
          </form>

          <div class="monitor-split">
            <div>
              <div class="panel-header" style="margin-bottom: 10px;">
                <h4 class="panel-title">Daily &amp; Live Readings (<span id="mon-count">0</span>)</h4>
              </div>
              <div class="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Date / Time</th>
                      <th>Weather</th>
                      <th>Temp</th>
                      <th>Humidity</th>
                      <th>Soil</th>
                      <th>Rain</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody id="mon-tbody"></tbody>
                </table>
              </div>
            </div>

            <div class="stack" style="gap: 14px;">
              <div>
                <div class="panel-header" style="margin-bottom: 6px;">
                  <h4 class="panel-title">Future Hardware JSON Payload</h4>
                </div>
                <pre class="hw-payload" id="mon-json"></pre>
              </div>
            </div>
          </div>
        </section>
      `;

      const drawTempHumGraph = (series) => {
        const svg = document.getElementById("graph-temp-hum");
        const grid = [25, 50, 75, 100].map((v) => {
          const y = 160 - (v / 100) * 135;
          return `<line x1="34" y1="${y}" x2="404" y2="${y}" stroke="#e4ece6" stroke-dasharray="4 4" /><text x="26" y="${y + 3}" fill="#788c7f" font-size="9.5" text-anchor="end">${v}</text>`;
        }).join("");

        if (series.length === 0) {
          svg.innerHTML = `${grid}<line x1="34" y1="160" x2="404" y2="160" stroke="#cddad0" stroke-width="1.5" /><text x="218" y="96" fill="#758a7d" font-size="11.5" font-weight="600" text-anchor="middle">Click "▶ Start Live Monitoring" or add a reading</text>`;
          return;
        }

        const n = series.length;
        const step = n > 1 ? 350 / (n - 1) : 0;
        const humPts = series.map((d, i) => [44 + i * step, 160 - (Math.min(100, Math.max(0, d.humidityPct)) / 100) * 135]);
        const tempPts = series.map((d, i) => [44 + i * step, 160 - (Math.min(50, Math.max(0, d.tempC)) / 50) * 135]);

        const humLine = humPts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
        const humArea = `44,160 ${humLine} ${humPts[humPts.length - 1][0].toFixed(1)},160`;
        const tempLine = tempPts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");

        const dots = series.map((d, i) => {
          const [hx, hy] = humPts[i];
          const [tx, ty] = tempPts[i];
          const lbl = d.time || d.date.slice(5);
          const showLbl = n <= 8 || i === 0 || i === n - 1 || i % 2 === 0;
          return `
            <circle cx="${hx.toFixed(1)}" cy="${hy.toFixed(1)}" r="3.5" fill="#e0a43b" stroke="#fff" stroke-width="1.5" />
            <circle cx="${tx.toFixed(1)}" cy="${ty.toFixed(1)}" r="3.5" fill="#c93b3b" stroke="#fff" stroke-width="1.5" />
            ${showLbl ? `<text x="${hx.toFixed(1)}" y="179" fill="#758a7d" font-size="9" font-weight="600" text-anchor="middle">${this.escape(lbl)}</text>` : ""}
          `;
        }).join("");

        svg.innerHTML = `
          <defs>
            <linearGradient id="humGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#e0a43b" stop-opacity="0.28" />
              <stop offset="100%" stop-color="#e0a43b" stop-opacity="0.02" />
            </linearGradient>
          </defs>
          ${grid}
          <line x1="34" y1="160" x2="404" y2="160" stroke="#cddad0" stroke-width="1.5" />
          <polygon points="${humArea}" fill="url(#humGrad)" />
          <polyline points="${humLine}" fill="none" stroke="#e0a43b" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
          <polyline points="${tempLine}" fill="none" stroke="#c93b3b" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
          ${dots}
        `;
      };

      const drawSoilRainGraph = (series) => {
        const svg = document.getElementById("graph-soil-rain");
        const threshY = 160 - (45 / 100) * 135;
        const grid = [25, 50, 75, 100].map((v) => {
          const y = 160 - (v / 100) * 135;
          return `<line x1="34" y1="${y}" x2="404" y2="${y}" stroke="#e4ece6" stroke-dasharray="4 4" /><text x="26" y="${y + 3}" fill="#788c7f" font-size="9.5" text-anchor="end">${v}%</text>`;
        }).join("");

        if (series.length === 0) {
          svg.innerHTML = `${grid}<line x1="34" y1="160" x2="404" y2="160" stroke="#cddad0" stroke-width="1.5" /><text x="218" y="96" fill="#758a7d" font-size="11.5" font-weight="600" text-anchor="middle">Soil moisture &amp; rain bars appear here</text>`;
          return;
        }

        const n = series.length;
        const step = n > 1 ? 350 / (n - 1) : 0;
        const soilPts = series.map((d, i) => [44 + i * step, 160 - (Math.min(100, Math.max(0, d.soilMoisturePct)) / 100) * 135]);
        const soilLine = soilPts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
        const soilArea = `44,160 ${soilLine} ${soilPts[soilPts.length - 1][0].toFixed(1)},160`;

        const extras = series.map((d, i) => {
          const [sx, sy] = soilPts[i];
          const rainH = Math.min(120, Math.round((Number(d.rainfallMm || 0) / 15) * 120));
          const lbl = d.time || d.date.slice(5);
          const showLbl = n <= 8 || i === 0 || i === n - 1 || i % 2 === 0;
          return `
            ${rainH > 0 ? `<rect x="${(sx - 6).toFixed(1)}" y="${160 - rainH}" width="12" height="${rainH}" rx="3" fill="#3b82f6" fill-opacity="0.45" />` : ""}
            <circle cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="3.6" fill="#2e8b57" stroke="#fff" stroke-width="1.5" />
            ${showLbl ? `<text x="${sx.toFixed(1)}" y="179" fill="#758a7d" font-size="9" font-weight="600" text-anchor="middle">${this.escape(lbl)}</text>` : ""}
          `;
        }).join("");

        svg.innerHTML = `
          <defs>
            <linearGradient id="soilGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#2e8b57" stop-opacity="0.30" />
              <stop offset="100%" stop-color="#2e8b57" stop-opacity="0.03" />
            </linearGradient>
          </defs>
          ${grid}
          <line x1="34" y1="${threshY.toFixed(1)}" x2="404" y2="${threshY.toFixed(1)}" stroke="#e0a43b" stroke-width="1.2" stroke-dasharray="5 3" />
          <line x1="34" y1="160" x2="404" y2="160" stroke="#cddad0" stroke-width="1.5" />
          <polygon points="${soilArea}" fill="url(#soilGrad)" />
          <polyline points="${soilLine}" fill="none" stroke="#2e8b57" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
          ${extras}
        `;
      };

      const render = () => {
        const latest = logs[0] || null;

        document.getElementById("mon-kpis").innerHTML = latest
          ? `
            <article class="stat-card"><div class="stat-head"><span>Air Temperature</span></div><div class="stat-value">${latest.tempC}&deg;C</div><div class="stat-trend">Latest ${this.escape(latest.date)} ${this.escape(latest.time)}</div></article>
            <article class="stat-card"><div class="stat-head"><span>Relative Humidity</span></div><div class="stat-value">${latest.humidityPct}%</div><div class="stat-trend">${latest.humidityPct > 80 ? "High humidity watch" : "Balanced air moisture"}</div></article>
            <article class="stat-card"><div class="stat-head"><span>Soil Moisture</span></div><div class="stat-value">${latest.soilMoisturePct}%</div><div class="stat-trend">Soil pH ${latest.soilPh || 6.5}</div></article>
            <article class="stat-card"><div class="stat-head"><span>Weather &amp; Rain</span></div><div class="stat-value" style="font-size: 1.25rem;">${this.escape(latest.weather)}</div><div class="stat-trend">${latest.rainfallMm} mm rain &bull; ${latest.windKmh || 10} km/h wind</div></article>
          `
          : `
            <article class="stat-card"><div class="stat-head"><span>Air Temperature</span></div><div class="stat-value">&mdash;</div><div class="stat-trend">No readings added yet</div></article>
            <article class="stat-card"><div class="stat-head"><span>Relative Humidity</span></div><div class="stat-value">&mdash;</div><div class="stat-trend">Click Start Live Monitoring</div></article>
            <article class="stat-card"><div class="stat-head"><span>Soil Moisture</span></div><div class="stat-value">&mdash;</div><div class="stat-trend">Ready for sensor</div></article>
            <article class="stat-card"><div class="stat-head"><span>Weather &amp; Rain</span></div><div class="stat-value" style="font-size: 1.25rem;">&mdash;</div><div class="stat-trend">No weather log yet</div></article>
          `;

        const adv = document.getElementById("mon-advisory");
        if (!latest) {
          adv.className = "monitor-advisory";
          adv.textContent = `📝 No daily readings recorded yet for ${landName}. Click "▶ Start Live Monitoring" for live graphs or save a reading below.`;
        } else if (latest.humidityPct >= 82 && latest.rainfallMm > 0) {
          adv.className = "monitor-advisory warn";
          adv.textContent = `⚠️ High Humidity (${latest.humidityPct}%) + Rain (${latest.rainfallMm} mm): Check drainage channels & watch for fungal leaf/fruit rot.`;
        } else if (latest.soilMoisturePct < 45) {
          adv.className = "monitor-advisory warn";
          adv.textContent = `💧 Low Soil Moisture (${latest.soilMoisturePct}%): Trigger drip/sprinkler irrigation cycle for ${landName}.`;
        } else {
          adv.className = "monitor-advisory";
          adv.textContent = `✅ Micro-climate Optimal: ${latest.tempC}°C air temp, ${latest.humidityPct}% humidity, and ${latest.soilMoisturePct}% soil moisture.`;
        }

        document.getElementById("mon-count").textContent = logs.length;
        const tbody = document.getElementById("mon-tbody");
        tbody.innerHTML = "";
        if (logs.length === 0) {
          tbody.innerHTML = `<tr><td colspan="7" style="text-align: center; color: var(--text-muted); padding: 18px;">No readings written yet.</td></tr>`;
        } else {
          logs.slice(0, 10).forEach((entry) => {
            const tr = document.createElement("tr");
            tr.innerHTML = `
              <td><strong>${this.escape(entry.date)}</strong><div style="font-size:0.72rem;color:var(--text-muted);">${this.escape(entry.time)}</div></td>
              <td>${this.escape(entry.weather)}</td>
              <td>${entry.tempC}&deg;C</td>
              <td>${entry.humidityPct}%</td>
              <td>${entry.soilMoisturePct}%</td>
              <td>${entry.rainfallMm} mm</td>
              <td><button type="button" class="mini-del">Del</button></td>
            `;
            tr.querySelector(".mini-del").addEventListener("click", () => {
              logs = logs.filter((x) => x.id !== entry.id);
              this.saveLogs(landId, logs);
              render();
            });
            tbody.appendChild(tr);
          });
        }

        const series = logs.slice(0, 10).reverse();
        drawTempHumGraph(series);
        drawSoilRainGraph(series);

        const payloadSample = latest
          ? {
              deviceId,
              landId,
              recordedAt: `${latest.date}T${latest.time}:00`,
              tempC: Number(latest.tempC),
              humidityPct: Number(latest.humidityPct),
              soilMoisturePct: Number(latest.soilMoisturePct),
              rainfallMm: Number(latest.rainfallMm),
              windKmh: Number(latest.windKmh || 10),
              soilPh: Number(latest.soilPh || 6.5),
              weather: latest.weather
            }
          : {
              deviceId,
              landId,
              recordedAt: `${todayStr}T08:00:00`,
              tempC: 28.5,
              humidityPct: 72,
              soilMoisturePct: seedMoisture || 65,
              rainfallMm: 0,
              windKmh: 10,
              soilPh: 6.5,
              weather: "Sunny"
            };
        document.getElementById("mon-json").textContent = JSON.stringify(payloadSample, null, 2);
      };

      const pushPacket = () => {
        const now = new Date();
        const prev = logs[0] || { tempC: 27.5, humidityPct: 70, soilMoisturePct: seedMoisture || 64 };
        const weathers = ["Sunny", "Partly Cloudy", "Morning Mist", "Light Rain"];
        const clamp = (val, min, max) => Math.max(min, Math.min(max, val));
        const sim = {
          id: "mon-" + Date.now() + "-" + Math.floor(Math.random() * 100),
          date: now.toISOString().slice(0, 10),
          time: now.toTimeString().slice(0, 8),
          tempC: Number(clamp(prev.tempC + (Math.random() * 1.8 - 0.9), 18, 39).toFixed(1)),
          humidityPct: Math.round(clamp(prev.humidityPct + (Math.random() * 8 - 4), 38, 95)),
          soilMoisturePct: Math.round(clamp(prev.soilMoisturePct + (Math.random() * 6 - 3), 30, 90)),
          rainfallMm: Number((Math.random() > 0.82 ? Math.random() * 4.5 : 0).toFixed(1)),
          windKmh: Math.round(6 + Math.random() * 12),
          soilPh: Number((6.2 + Math.random() * 0.6).toFixed(1)),
          weather: weathers[Math.floor(Math.random() * weathers.length)],
          notes: `Live packet from ${deviceId}`
        };
        logs.unshift(sim);
        if (logs.length > 40) logs = logs.slice(0, 40);
        this.saveLogs(landId, logs);
        render();
      };

      document.getElementById("live-toggle-btn").addEventListener("click", () => {
        const btn = document.getElementById("live-toggle-btn");
        const dot = document.getElementById("live-dot");
        const txt = document.getElementById("live-status-text");
        if (liveTimer) {
          clearInterval(liveTimer);
          liveTimer = null;
          btn.classList.remove("running");
          btn.textContent = "▶ Start Live Monitoring";
          dot.classList.remove("on");
          txt.textContent = `Node ${deviceId} • Standby`;
        } else {
          pushPacket();
          liveTimer = setInterval(pushPacket, 2000);
          btn.classList.add("running");
          btn.textContent = "⏸ Pause Live Monitoring";
          dot.classList.add("on");
          txt.textContent = `Node ${deviceId} • LIVE STREAM (2s)`;
        }
      });

      document.getElementById("mon-form").addEventListener("submit", (e) => {
        e.preventDefault();
        const entry = {
          id: "mon-" + Date.now(),
          date: document.getElementById("m-date").value,
          time: document.getElementById("m-time").value,
          tempC: parseFloat(document.getElementById("m-temp").value) || 0,
          humidityPct: parseInt(document.getElementById("m-hum").value, 10) || 0,
          soilMoisturePct: parseInt(document.getElementById("m-soil").value, 10) || 0,
          rainfallMm: parseFloat(document.getElementById("m-rain").value) || 0,
          windKmh: parseInt(document.getElementById("m-wind").value, 10) || 0,
          soilPh: parseFloat(document.getElementById("m-ph").value) || 6.5,
          weather: document.getElementById("m-weather").value,
          notes: document.getElementById("m-notes").value.trim()
        };
        logs.unshift(entry);
        this.saveLogs(landId, logs);
        document.getElementById("m-notes").value = "";
        render();
        if (typeof window.showToast === "function") window.showToast("Saved daily weather & sensor reading.");
      });

      document.getElementById("sim-hw-btn").addEventListener("click", pushPacket);

      document.getElementById("export-hw-btn").addEventListener("click", () => {
        const blob = new Blob([JSON.stringify({ deviceId, landId, landName, logs }, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${landId}-daily-monitoring.json`;
        a.click();
        URL.revokeObjectURL(url);
      });

      render();
    }
  };
})();

/* Demo notice bar is now injected as a static bar inside the content area by AgriHelpers.initShell() so it never covers cards. */
