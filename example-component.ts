// Ejemplo de uso del nuevo formato de componente
// Este archivo muestra cómo el backend enviaría el componente HeaderGlobal

export const exampleHeaderGlobal = {
  "id": "CTkyUAnBacKHeVO66BnZf",
  "type": "Component", 
  "props": {
    "version": "1.0.0",
    "category": "layout",
    "display_name": "HeaderGlobal",
    "date": "21 Noviembre 2025",
    "searchPlaceholder": "Buscar noticias...",
    "showSubscribe": true,
    "subscribeLabel": "Suscríbete",
    "subElements": [
      {
        "id": "vvie65e1fdi",
        "href": "/deportes/tenis", 
        "options": {},
        "subelement_name": "tenis"
      },
      {
        "id": "8z73zrk1ole",
        "href": "/deportes/fulbo",
        "subelement_name": "fulbo"
      }
    ]
  },
  "children": []
};

// El ComponentRenderer ahora:
// 1. Detecta display_name = "HeaderGlobal"
// 2. Mapea subElements a navItems con { href, label: subelement_name }
// 3. Pasa las props limpias al componente HeaderGlobal