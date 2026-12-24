// Dane modeli 3D. Dodaj nowy wpis, a kafelek i podstrona powstaną automatycznie.
const projects = {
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
    },
    "pirate-ship": {
        "category": "vehicles",
        "cover": "assets/images/projects/ship.webp",
        "ready": false,
        "name": {
            "en": "Pirate Ship",
            "pl": "Statek piracki"
        },
        "card": {
            "en": "3D Modeling",
            "pl": "Modelowanie 3D"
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
            "en": "A historical horse-drawn carriage with a wooden cabin, spoked wheels and metal fittings. The asset uses three 2K PBR texture sets for the cabin, wheels and accessories, and metal parts. The presentation includes close-ups, a 360° turntable and a technical breakdown of the original geometry, UV layout and materials.",
            "pl": "Model historycznej karocy z drewnianą kabiną, kołami szprychowymi i metalowymi okuciami. Model wykorzystuje trzy zestawy tekstur PBR w rozdzielczości 2K: dla kabiny, kół i dodatków oraz elementów metalowych. Prezentacja obejmuje zbliżenia detali, animację obrotową 360° oraz analizę oryginalnej siatki, map UV i materiałów."
        },
        "video": "assets/videos/carriage/turntable.mp4",
        "model": "",
        "demoMedia": false,
        "renders": [
            "assets/images/projects/carriage/hero.webp",
            "assets/images/projects/carriage/reverse.webp",
            "assets/images/projects/carriage/side.webp",
            "assets/images/projects/carriage/top.webp",
            "assets/images/projects/carriage/cabin-detail.webp",
            "assets/images/projects/carriage/wheel-detail.webp"
        ],
        "breakdown": {
            "wireframe": "assets/images/projects/carriage/wireframe.webp",
            "clay": "assets/images/projects/carriage/clay.webp",
            "uv": "assets/images/projects/carriage/uv.webp",
            "textures": [
                {
                    "src": "assets/images/projects/carriage/pbr-body.webp",
                    "title": {
                        "en": "PBR • Carriage Body",
                        "pl": "PBR • Kabina karocy"
                    }
                },
                {
                    "src": "assets/images/projects/carriage/pbr-wheels.webp",
                    "title": {
                        "en": "PBR • Wheels & Accessories",
                        "pl": "PBR • Koła i dodatki"
                    }
                },
                {
                    "src": "assets/images/projects/carriage/pbr-metal.webp",
                    "title": {
                        "en": "PBR • Metal Parts",
                        "pl": "PBR • Elementy metalowe"
                    }
                }
            ]
        }
    }
};
