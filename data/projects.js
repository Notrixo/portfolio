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
            "uv": "assets/images/projects/pirate-ship/materials/01-uv.webp",
            "textures": "assets/images/projects/pirate-ship/materials/01-maps.webp"
        },
        "materials": [
            {
                "name": {
                    "pl": "Drewno",
                    "en": "Wood"
                },
                "source": "M_zwykłe drewno",
                "uv": "assets/images/projects/pirate-ship/materials/01-uv.webp",
                "textures": "assets/images/projects/pirate-ship/materials/01-maps.webp"
            },
            {
                "name": {
                    "pl": "Metal",
                    "en": "Metal"
                },
                "source": "M_metal",
                "uv": "assets/images/projects/pirate-ship/materials/02-uv.webp",
                "textures": "assets/images/projects/pirate-ship/materials/02-maps.webp"
            },
            {
                "name": {
                    "pl": "Deski i słupy",
                    "en": "Planks and posts"
                },
                "source": "M-deski słupy",
                "uv": "assets/images/projects/pirate-ship/materials/03-uv.webp",
                "textures": "assets/images/projects/pirate-ship/materials/03-maps.webp"
            },
            {
                "name": {
                    "pl": "Deski pokładu",
                    "en": "Deck planks"
                },
                "source": "M_deski podłogowe",
                "uv": "assets/images/projects/pirate-ship/materials/04-uv.webp",
                "textures": "assets/images/projects/pirate-ship/materials/04-maps.webp"
            },
            {
                "name": {
                    "pl": "Metal lamp",
                    "en": "Lantern metal"
                },
                "source": "metal lampa",
                "uv": "assets/images/projects/pirate-ship/materials/05-uv.webp",
                "textures": "assets/images/projects/pirate-ship/materials/05-maps.webp"
            },
            {
                "name": {
                    "pl": "Szkło",
                    "en": "Glass"
                },
                "source": "szkło",
                "uv": "assets/images/projects/pirate-ship/materials/06-uv.webp",
                "textures": "assets/images/projects/pirate-ship/materials/06-maps.webp"
            },
            {
                "name": {
                    "pl": "Czaszka",
                    "en": "Skull"
                },
                "source": "czaszka",
                "uv": "assets/images/projects/pirate-ship/materials/07-uv.webp",
                "textures": "assets/images/projects/pirate-ship/materials/07-maps.webp"
            },
            {
                "name": {
                    "pl": "Zęby",
                    "en": "Teeth"
                },
                "source": "zęby",
                "uv": "assets/images/projects/pirate-ship/materials/08-uv.webp",
                "textures": "assets/images/projects/pirate-ship/materials/08-maps.webp"
            },
            {
                "name": {
                    "pl": "Żagle / tkanina",
                    "en": "Sails / fabric"
                },
                "source": "M_materiał",
                "uv": "assets/images/projects/pirate-ship/materials/09-uv.webp",
                "textures": "assets/images/projects/pirate-ship/materials/09-maps.webp"
            },
            {
                "name": {
                    "pl": "Lina",
                    "en": "Ropes"
                },
                "source": "M_lina",
                "uv": "assets/images/projects/pirate-ship/materials/10-uv.webp",
                "textures": "assets/images/projects/pirate-ship/materials/10-maps.webp"
            },
            {
                "name": {
                    "pl": "Czarne drewno",
                    "en": "Black wood"
                },
                "source": "M_Drewno CZARNE",
                "uv": "assets/images/projects/pirate-ship/materials/11-uv.webp",
                "textures": "assets/images/projects/pirate-ship/materials/11-maps.webp"
            }
        ]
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
            "uv": "assets/images/projects/magic-forest/materials/01-uv.webp",
            "textures": "assets/images/projects/magic-forest/materials/01-maps.webp"
        },
        "materials": [
            {
                "name": {
                    "pl": "Skała",
                    "en": "Rock"
                },
                "source": "M_Skała.001",
                "uv": "assets/images/projects/magic-forest/materials/01-uv.webp",
                "textures": "assets/images/projects/magic-forest/materials/01-maps.webp"
            },
            {
                "name": {
                    "pl": "Liście i gałęzie",
                    "en": "Leaves and branches"
                },
                "source": "M_Galąść.001",
                "uv": "assets/images/projects/magic-forest/materials/02-uv.webp",
                "textures": "assets/images/projects/magic-forest/materials/02-maps.webp"
            },
            {
                "name": {
                    "pl": "Pnie drzew",
                    "en": "Tree trunks"
                },
                "source": "M_PieńDrzewa.001",
                "uv": "assets/images/projects/magic-forest/materials/03-uv.webp",
                "textures": "assets/images/projects/magic-forest/materials/03-maps.webp"
            },
            {
                "name": {
                    "pl": "Ściana",
                    "en": "Wall"
                },
                "source": "M_ściana.001",
                "uv": "assets/images/projects/magic-forest/materials/04-uv.webp",
                "textures": "assets/images/projects/magic-forest/materials/04-maps.webp"
            },
            {
                "name": {
                    "pl": "Deski",
                    "en": "Planks"
                },
                "source": "M_Deski.001",
                "uv": "assets/images/projects/magic-forest/materials/05-uv.webp",
                "textures": "assets/images/projects/magic-forest/materials/05-maps.webp"
            },
            {
                "name": {
                    "pl": "Dachówka",
                    "en": "Roof tiles"
                },
                "source": "M_Dachówka.001",
                "uv": "assets/images/projects/magic-forest/materials/06-uv.webp",
                "textures": "assets/images/projects/magic-forest/materials/06-maps.webp"
            },
            {
                "name": {
                    "pl": "Schody",
                    "en": "Stairs"
                },
                "source": "M_Schody.001",
                "uv": "assets/images/projects/magic-forest/materials/07-uv.webp",
                "textures": "assets/images/projects/magic-forest/materials/07-maps.webp"
            },
            {
                "name": {
                    "pl": "Posadzka",
                    "en": "Concrete floor"
                },
                "source": "M_BetonowaPosadzka.001",
                "uv": "assets/images/projects/magic-forest/materials/08-uv.webp",
                "textures": "assets/images/projects/magic-forest/materials/08-maps.webp"
            },
            {
                "name": {
                    "pl": "Framuga i klamka",
                    "en": "Door frame and handle"
                },
                "source": "F_framugaDrzwi i Nawisy oraz klamka.001",
                "uv": "assets/images/projects/magic-forest/materials/09-uv.webp",
                "textures": "assets/images/projects/magic-forest/materials/09-maps.webp"
            },
            {
                "name": {
                    "pl": "Drzwi",
                    "en": "Door"
                },
                "source": "F_Drzwi.001",
                "uv": "assets/images/projects/magic-forest/materials/10-uv.webp",
                "textures": "assets/images/projects/magic-forest/materials/10-maps.webp"
            },
            {
                "name": {
                    "pl": "Rama leżaka",
                    "en": "Deck chair frame"
                },
                "source": "M_obudowaLeżalpwa.001",
                "uv": "assets/images/projects/magic-forest/materials/11-uv.webp",
                "textures": "assets/images/projects/magic-forest/materials/11-maps.webp"
            },
            {
                "name": {
                    "pl": "Tkanina leżaka",
                    "en": "Deck chair fabric"
                },
                "source": "M_Materiał)Leżakowy.001",
                "uv": "assets/images/projects/magic-forest/materials/12-uv.webp",
                "textures": "assets/images/projects/magic-forest/materials/12-maps.webp"
            },
            {
                "name": {
                    "pl": "Gładkie drewno",
                    "en": "Smooth wood"
                },
                "source": "M_Drewno_Wygładzone.001",
                "uv": "assets/images/projects/magic-forest/materials/13-uv.webp",
                "textures": "assets/images/projects/magic-forest/materials/13-maps.webp"
            },
            {
                "name": {
                    "pl": "Słoma",
                    "en": "Straw"
                },
                "source": "M_Słoma.001",
                "uv": "assets/images/projects/magic-forest/materials/14-uv.webp",
                "textures": "assets/images/projects/magic-forest/materials/14-maps.webp"
            },
            {
                "name": {
                    "pl": "Woda",
                    "en": "Water"
                },
                "source": "M_woda.001",
                "uv": "assets/images/projects/magic-forest/materials/15-uv.webp",
                "textures": "assets/images/projects/magic-forest/materials/15-maps.webp"
            },
            {
                "name": {
                    "pl": "Gleba",
                    "en": "Soil"
                },
                "source": "M_Gleba.001",
                "uv": "assets/images/projects/magic-forest/materials/16-uv.webp",
                "textures": "assets/images/projects/magic-forest/materials/16-maps.webp"
            },
            {
                "name": {
                    "pl": "Most – drewno",
                    "en": "Bridge wood"
                },
                "source": "M_Most Drewno.001",
                "uv": "assets/images/projects/magic-forest/materials/17-uv.webp",
                "textures": "assets/images/projects/magic-forest/materials/17-maps.webp"
            },
            {
                "name": {
                    "pl": "Most – kamień",
                    "en": "Bridge stone"
                },
                "source": "M_Most Kamień.001",
                "uv": "assets/images/projects/magic-forest/materials/18-uv.webp",
                "textures": "assets/images/projects/magic-forest/materials/18-maps.webp"
            },
            {
                "name": {
                    "pl": "Metal – srebro",
                    "en": "Silver metal"
                },
                "source": "M_Metal(srebro).001",
                "uv": "assets/images/projects/magic-forest/materials/19-uv.webp",
                "textures": "assets/images/projects/magic-forest/materials/19-maps.webp"
            },
            {
                "name": {
                    "pl": "Szkło",
                    "en": "Glass"
                },
                "source": "M_Szkło.001",
                "uv": "assets/images/projects/magic-forest/materials/20-uv.webp",
                "textures": "assets/images/projects/magic-forest/materials/20-maps.webp"
            }
        ]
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
            "en": "A historical horse-drawn carriage with a wooden cabin, spoked wheels and metal fittings. The asset uses three 2K PBR texture sets for the cabin, wheels and accessories, and metal parts. The presentation includes three full-model views, a 360° turntable and a technical breakdown of the original geometry, UV layout and materials. Cover background: photographic HDRI Dark Autumn Forest by Dimitrios Savva and Greg Zaal (Poly Haven, CC0).",
            "pl": "Model historycznej karocy z drewnianą kabiną, kołami szprychowymi i metalowymi okuciami. Model wykorzystuje trzy zestawy tekstur PBR w rozdzielczości 2K: dla kabiny, kół i dodatków oraz elementów metalowych. Prezentacja obejmuje trzy ujęcia całego modelu, animację obrotową 360° oraz analizę oryginalnej siatki, map UV i materiałów. Tło okładki: fotograficzne HDRI Dark Autumn Forest autorstwa Dimitriosa Savvy i Grega Zaala (Poly Haven, CC0)."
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
            "uv": "assets/images/projects/carriage/materials/01-uv.webp",
            "textures": "assets/images/projects/carriage/materials/01-maps.webp"
        },
        "materials": [
            {
                "name": {
                    "pl": "Kabina",
                    "en": "Cabin"
                },
                "source": "M_Karoca",
                "uv": "assets/images/projects/carriage/materials/01-uv.webp",
                "textures": "assets/images/projects/carriage/materials/01-maps.webp"
            },
            {
                "name": {
                    "pl": "Metal",
                    "en": "Metal"
                },
                "source": "M_metal",
                "uv": "assets/images/projects/carriage/materials/02-uv.webp",
                "textures": "assets/images/projects/carriage/materials/02-maps.webp"
            },
            {
                "name": {
                    "pl": "Koła i dodatki",
                    "en": "Wheels and accessories"
                },
                "source": "M_koła i dodatki",
                "uv": "assets/images/projects/carriage/materials/03-uv.webp",
                "textures": "assets/images/projects/carriage/materials/03-maps.webp"
            }
        ]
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
            "uv": "assets/images/projects/flying-dutchman-sword/materials/01-uv.webp",
            "textures": "assets/images/projects/flying-dutchman-sword/materials/01-maps.webp"
        },
        "materials": [
            {
                "name": {
                    "pl": "Rękojeść",
                    "en": "Hilt"
                },
                "source": "M_rękojeść",
                "uv": "assets/images/projects/flying-dutchman-sword/materials/01-uv.webp",
                "textures": "assets/images/projects/flying-dutchman-sword/materials/01-maps.webp"
            },
            {
                "name": {
                    "pl": "Ostrze",
                    "en": "Blade"
                },
                "source": "M_ostrze",
                "uv": "assets/images/projects/flying-dutchman-sword/materials/02-uv.webp",
                "textures": "assets/images/projects/flying-dutchman-sword/materials/02-maps.webp"
            },
            {
                "name": {
                    "pl": "Kamienie ozdobne",
                    "en": "Decorative gems"
                },
                "source": "M_kamyszki diamenty",
                "uv": "assets/images/projects/flying-dutchman-sword/materials/03-uv.webp",
                "textures": "assets/images/projects/flying-dutchman-sword/materials/03-maps.webp"
            },
            {
                "name": {
                    "pl": "Czaszki",
                    "en": "Skulls"
                },
                "source": "M_czaszki",
                "uv": "assets/images/projects/flying-dutchman-sword/materials/04-uv.webp",
                "textures": "assets/images/projects/flying-dutchman-sword/materials/04-maps.webp"
            }
        ]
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
