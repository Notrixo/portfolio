// Dane modeli 3D. Zrealizowane prace pojawiają się w głównej galerii.
const projects = {
    "pirate-ship": {
        "category": "vehicles",
        "cover": "assets/images/projects/pirate-ship/cover.webp",
        "ready": true,
        "name": {
            "en": "Pirate Ship",
            "pl": "Statek piracki"
        },
        "card": {
            "en": "Vehicle · Detailed modeling",
            "pl": "Pojazd · Szczegółowe modelowanie"
        },
        "software": "Blender, Substance Painter",
        "categoryLabel": {
            "en": "Vehicle visualization",
            "pl": "Wizualizacja pojazdu"
        },
        "triangles": "294,427",
        "textureResolution": "11 × 2K",
        "description": {
            "en": "A detailed pirate sailing ship created during my internship. The model focuses on the hull, deck, sails and extensive rigging, with eleven authored PBR material sets and the original UV layout. It was designed for detailed visualization rather than a low-poly game asset. The cover uses the CC0 photographic HDRI The Sky Is On Fire from Poly Haven; the ship is rendered from the original 3D model.",
            "pl": "Szczegółowy model żaglowca pirackiego wykonany podczas praktyk. Projekt skupia się na budowie kadłuba, pokładu, żagli i rozbudowanego takielunku. Zastosowałem jedenaście zestawów materiałów PBR oraz oryginalnie przygotowane mapy UV. Model powstał z myślą o wizualizacji, a nie jako zoptymalizowany asset low poly do gry. Okładka wykorzystuje fotograficzne HDRI The Sky Is On Fire (Poly Haven, CC0); statek jest renderem oryginalnego modelu 3D."
        },
        "video": "assets/videos/pirate-ship/turntable.mp4",
        "model": "",
        "demoMedia": false,
        "renders": [
            "assets/images/projects/pirate-ship/render-1.webp",
            "assets/images/projects/pirate-ship/render-2.webp",
            "assets/images/projects/pirate-ship/render-3.webp"
        ],
        "breakdown": {
            "wireframe": "assets/images/projects/pirate-ship/wireframe.webp",
            "clay": "assets/images/projects/pirate-ship/clay.webp",
            "uv": "assets/images/projects/pirate-ship/uv.webp",
            "textures": "assets/images/projects/pirate-ship/textures.webp"
        }
    },
    "magic-forest": {
        "category": "environments",
        "cover": "assets/images/projects/magic-forest/cover.webp",
        "ready": true,
        "name": {
            "en": "Magical Forest Diorama",
            "pl": "Diorama – Magiczny Las"
        },
        "card": {
            "en": "Environment · Diorama",
            "pl": "Otoczenie · Diorama"
        },
        "software": "Blender, Substance Painter",
        "categoryLabel": {
            "en": "Environment art",
            "pl": "Grafika otoczenia"
        },
        "triangles": "114,058",
        "textureResolution": "2K PBR",
        "description": {
            "en": "A stylized fantasy diorama created for a 3D graphics class. The vertically layered scene combines a rocky hillside, a small cottage, a waterfall, a bridge and colored forest vegetation. The presentation includes full-diorama compositions and a player-height view from the bridge. The original geometry, UV maps, material sets and colored lighting have been preserved.",
            "pl": "Stylizowana diorama fantasy przygotowana na zajęcia grafiki 3D. Piętrowa kompozycja łączy skaliste zbocze, domek, wodospad, most i kolorową roślinność. Prezentacja pokazuje całą dioramę oraz widok z wysokości gracza na moście. Zachowana została oryginalna geometria, mapy UV, materiały i kolorowe oświetlenie sceny."
        },
        "video": "assets/videos/magic-forest/turntable.mp4",
        "model": "",
        "demoMedia": false,
        "renders": [
            "assets/images/projects/magic-forest/render-1.webp",
            "assets/images/projects/magic-forest/render-2.webp",
            "assets/images/projects/magic-forest/render-3.webp"
        ],
        "breakdown": {
            "wireframe": "assets/images/projects/magic-forest/wireframe.webp",
            "clay": "assets/images/projects/magic-forest/clay.webp",
            "uv": "assets/images/projects/magic-forest/uv.webp",
            "textures": "assets/images/projects/magic-forest/textures.webp"
        }
    },
    "carriage": {
        "category": "vehicles",
        "cover": "assets/images/projects/carriage/cover.webp",
        "ready": true,
        "name": {
            "en": "Horse-Drawn Carriage",
            "pl": "Karoca"
        },
        "card": {
            "en": "Vehicle · PBR Texturing",
            "pl": "Pojazd · Teksturowanie PBR"
        },
        "software": "Blender, Substance Painter",
        "categoryLabel": {
            "en": "Historical Vehicle",
            "pl": "Pojazd historyczny"
        },
        "triangles": "25,271",
        "textureResolution": "3 × 2K",
        "description": {
            "en": "A historical horse-drawn carriage with a wooden cabin, spoked wheels and metal fittings. The asset uses three 2K PBR texture sets for the cabin, wheels and accessories, and metal parts. The presentation includes three full-model views, a 360° turntable and a technical breakdown of the original geometry, UV layout and materials. Cover background: photographic HDRI Stone Alley 02 by Andreas Mischok (Poly Haven, CC0).",
            "pl": "Model historycznej karocy z drewnianą kabiną, kołami szprychowymi i metalowymi okuciami. Model wykorzystuje trzy zestawy tekstur PBR w rozdzielczości 2K: dla kabiny, kół i dodatków oraz elementów metalowych. Prezentacja obejmuje trzy ujęcia całego modelu, animację obrotową 360° oraz analizę oryginalnej siatki, map UV i materiałów. Tło okładki: fotograficzne HDRI Stone Alley 02 autorstwa Andreasa Mischoka (Poly Haven, CC0)."
        },
        "video": "assets/videos/carriage/turntable.mp4",
        "model": "",
        "demoMedia": false,
        "renders": [
            "assets/images/projects/carriage/hero.webp",
            "assets/images/projects/carriage/reverse.webp",
            "assets/images/projects/carriage/side.webp"
        ],
        "breakdown": {
            "wireframe": "assets/images/projects/carriage/wireframe.webp",
            "clay": "assets/images/projects/carriage/clay.webp",
            "uv": "assets/images/projects/carriage/uv.webp",
            "textures": "assets/images/projects/carriage/textures.webp"
        }
    },
    "flying-dutchman-sword": {
        "category": "props",
        "cover": "assets/images/projects/flying-dutchman-sword/cover.webp",
        "ready": true,
        "name": {
            "en": "Flying Dutchman's Sword",
            "pl": "Miecz Holendra"
        },
        "card": {
            "en": "Fantasy prop · Ornamental modeling",
            "pl": "Rekwizyt fantasy · Modelowanie ornamentów"
        },
        "software": "Blender, Substance Painter",
        "categoryLabel": {
            "en": "Fantasy prop",
            "pl": "Rekwizyt fantasy"
        },
        "triangles": "16,536",
        "textureResolution": "4 × 2K",
        "description": {
            "en": "A stylized pirate-fantasy sword with a curved silhouette, an ornamental guard, skull motifs and decorative elements. The project explores complex hard-surface forms and stylized PBR materials, using four authored 2K texture sets. The renders present the complete digital model from different angles alongside its original topology, UV layout and materials.",
            "pl": "Stylizowany miecz w klimacie pirackiego fantasy, z zakrzywioną sylwetką, zdobioną rękojeścią, motywami czaszek i elementami dekoracyjnymi. Projekt pokazuje modelowanie złożonych kształtów hard surface i stylizowane materiały PBR z czterech zestawów tekstur 2K. Rendery przedstawiają cały model cyfrowy z różnych stron oraz jego oryginalną siatkę, mapy UV i materiały."
        },
        "video": "assets/videos/flying-dutchman-sword/turntable.mp4",
        "model": "",
        "demoMedia": false,
        "renders": [
            "assets/images/projects/flying-dutchman-sword/render-1.webp",
            "assets/images/projects/flying-dutchman-sword/render-2.webp",
            "assets/images/projects/flying-dutchman-sword/render-3.webp"
        ],
        "breakdown": {
            "wireframe": "assets/images/projects/flying-dutchman-sword/wireframe.webp",
            "clay": "assets/images/projects/flying-dutchman-sword/clay.webp",
            "uv": "assets/images/projects/flying-dutchman-sword/uv.webp",
            "textures": "assets/images/projects/flying-dutchman-sword/textures.webp"
        }
    },
    "vintage-telephone": {
        "category": "props",
        "cover": "assets/images/projects/telephone.webp",
        "ready": true,
        "software": "Blender, Substance Painter",
        "categoryKey": "projectGameProp",
        "triangles": "",
        "textureResolution": "",
        "video": "assets/videos/hero.mp4",
        "model": "https://modelviewer.dev/shared-assets/models/Astronaut.glb",
        "demoMedia": true,
        "renders": [
            "assets/images/projects/telephone/render-01.webp",
            "assets/images/projects/telephone/render-02.webp",
            "assets/images/projects/telephone/render-03.webp"
        ],
        "breakdown": {
            "wireframe": "assets/images/projects/telephone/wireframe.webp",
            "clay": "assets/images/projects/telephone/clay.webp",
            "uv": "assets/images/projects/telephone/uv.webp",
            "textures": "assets/images/projects/telephone/textures.webp"
        },
        "name": {
            "en": "Vintage Telephone",
            "pl": "Telefon retro"
        },
        "card": {
            "en": "Props · PBR Texturing",
            "pl": "Rekwizyty · Teksturowanie PBR"
        },
        "description": {
            "en": "Project description goes here. Describe the inspiration, purpose and creation process of this 3D model.",
            "pl": "Tutaj znajdzie się opis projektu, inspiracji, przeznaczenia i procesu tworzenia modelu 3D."
        }
    },
    "detective-apartment": {
        "category": "environments",
        "cover": "assets/images/projects/apartment.webp",
        "ready": false,
        "name": {
            "en": "Detective Apartment",
            "pl": "Mieszkanie detektywa"
        },
        "card": {
            "en": "Environment Art",
            "pl": "Grafika otoczenia"
        }
    }
};

// Zachowaj starsze podstrony w przygotowaniu i wcześniejsze adresy, bez pustych kafelków w galerii.
Object.defineProperty(projects, "vintage-telephone", { enumerable: false });
Object.defineProperty(projects, "detective-apartment", { enumerable: false });
Object.defineProperty(projects, "turntable", { value: projects.carriage, enumerable: false });
