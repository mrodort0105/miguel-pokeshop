# miguel-Pokeshop (Ionic + Angular, hasta UT3)

Arrancar: `npm install` y luego `npx ng serve` → http://localhost:4200

Dónde está cada apartado (busca "UT3.x" en el código):
- UT2.2 TypeScript → src/app/models/carta.ts
- UT2.3 Componentes → src/app/components/carta/
- UT2.4 Data binding → todos los .html ({{ }}, [prop], (evento), [(ngModel)])
- UT2.5 Directivas → @if / @for en src/app/home/home.page.html
- UT3.1/3.2 Grid responsiva → home.page.html (ion-grid, size / size-md / size-lg)
- UT3.3 Flexbox → carta.component.html (ion-justify-content-between...)
- UT3.4 Theming → src/theme/variables.scss
- UT3.5 Modo oscuro → home.page.html (ion-toggle) + home.page.ts (cambiarTema)
- UT3.6 Iconos → addIcons en los .ts y <ion-icon> en los .html
- UT3.7 Tipografía → angular.json (fuentes) + variables.scss
- UT3.8 Imágenes → carta.component.html (ion-img)
- UT3.9 Formularios → home.page.html (Datos del pedido)
- UT3.10 Toast y Alert → home.page.ts (anadir, pedir)
- UT3.11 Skeletons → home.page.html + ngOnInit en home.page.ts
- UT3.12 Gestos y animación → ion-item-sliding (home.page.html) y onAnadir (carta.component.ts)
