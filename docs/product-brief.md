# VashaSpace — Full-Stack-Ready Property Discovery Platform

Act as a senior software architect, creative frontend engineer, UI/UX designer and geospatial application developer.

Build a premium, production-quality property discovery platform called **VashaSpace**, initially targeting Naivasha, Kenya.

## 1. Product vision

VashaSpace is not a traditional property classifieds website. It is a map-first rental discovery platform that helps people find genuinely available rental properties without physically walking around neighbourhoods or contacting multiple agents.

The primary competitive advantage is accurate rental availability, interactive geographic search and an exceptional user experience.

Brand name: VashaSpace

Tagline: Find your next space.

## 2. Infrastructure constraints

Currently, I only have GitHub.

Therefore:

- Do not require a VPS.
- Do not require paid infrastructure.
- Do not require a paid API subscription.
- The initial application must support static deployment through GitHub Pages for demonstration purposes.
- Build and run the application locally first.
- Use realistic, clearly identified sample data during development.
- Architect the application so Supabase can be integrated later without rebuilding the frontend.
- Do not hardcode secrets or API credentials.
- Do not implement fake authentication or payment functionality and present it as production-ready.

## 3. Technology stack

Use the following technologies:

### Core frontend

- React
- Vite
- TypeScript with strict mode
- Tailwind CSS
- shadcn/ui
- Radix UI
- React Router with GitHub Pages-compatible routing
- Lucide React icons

### Motion and interaction

- GSAP
- GSAP ScrollTrigger
- Motion (Framer Motion)
- Lenis, where appropriate
- Embla Carousel
- PhotoSwipe

### Geospatial technologies

- MapLibre GL JS
- Terra Draw
- GeoJSON
- Turf.js for client-side geographic calculations
- A legally permitted map tile provider for development

### Application state and data

- Zustand
- TanStack Query
- TanStack Table
- React Hook Form
- Zod
- Recharts
- IndexedDB or localStorage for appropriate prototype persistence

### Future backend integration

Prepare service interfaces for:

- Supabase
- PostgreSQL
- PostGIS
- Supabase Auth
- Supabase Realtime
- Supabase Storage
- Safaricom M-Pesa Daraja API

### Development and testing

- pnpm
- ESLint
- Prettier
- Vitest
- Playwright
- GitHub Actions

Use compatible stable package versions and verify package documentation before implementation.

## 4. Design direction

Study the attached real estate interface screenshot carefully.

Use it as the primary visual reference for the property discovery interface.

Also study the design quality, typography, layouts and motion principles available at:

https://motionsites.ai/

Create an original design inspired by premium architectural websites, modern PropTech platforms and award-winning digital experiences.

The application should feel like a professionally funded technology startup.

### Visual requirements

- Premium editorial typography.
- Carefully controlled whitespace.
- Warm off-white backgrounds.
- Charcoal typography.
- Muted forest-green accents.
- Architectural photography.
- Thin, subtle borders.
- Refined rounded corners.
- Excellent visual hierarchy.
- Consistent spacing.
- High-quality custom map styling.
- Smooth, intentional transitions.
- Responsive desktop, tablet and mobile layouts.

### Avoid

- Generic AI-generated website layouts.
- Excessive gradients.
- Neon colours.
- Unnecessary glowing effects.
- Excessive glassmorphism.
- Oversized rounded cards everywhere.
- Generic illustrations.
- Emoji icons.
- Unnecessary decorative elements.
- Repetitive template sections.
- Animations that interfere with usability.

Do not make the interface look like a generic shadcn dashboard.

Customize the components to establish a distinctive VashaSpace identity.

## 5. Public homepage

Create a premium cinematic homepage that introduces the platform.

Include:

- Minimal navigation header.
- Custom VashaSpace wordmark.
- Architectural hero photography.
- Large editorial headline.
- Integrated property search.
- Featured available properties.
- Explore by neighbourhood.
- Interactive map preview.
- Recently confirmed vacancies.
- How VashaSpace works.
- Landlord onboarding section.
- Professional footer.

Use GSAP for subtle image reveals, typography transitions, scroll-triggered animations and architectural parallax.

Do not sacrifice performance for visual effects.

## 6. Property discovery interface

This is the most important page.

Closely follow the attached screenshot's layout and interaction principles.

Create a full-height, map-first property discovery experience.

### Desktop layout

- Minimal navigation across the top.
- Interactive map occupying approximately 55% of the screen.
- Property discovery panel occupying approximately 45%.
- Floating search and filter controls above the map.
- Selected property details in the right panel.
- Horizontal property carousel beneath the selected property.
- Custom price markers.
- Resizable or collapsible property panel where appropriate.

### Map functionality

Implement actual interactive functionality:

- Pan and zoom.
- Property price markers.
- Marker clustering.
- Marker selection.
- Synchronization between selected map markers and property cards.
- Search within the visible map area.
- Fit map bounds to filtered results.
- Map zoom controls.
- Geolocation with explicit user permission.
- Fullscreen map mode.
- Neighbourhood labels.
- Custom map styling.
- Freehand polygon search.

### Freehand polygon search

Use Terra Draw, MapLibre and Turf.js.

Allow the user to draw an irregular boundary around a geographical area.

When a polygon is completed:

1. Identify properties inside the boundary.
2. Update the property results.
3. Update the property count.
4. Highlight the selected geographical area.
5. Allow the user to edit or clear the boundary.

Prepare this functionality for future server-side PostGIS integration.

### Filters

Include:

- Monthly rent range.
- Property type.
- Number of bedrooms.
- Number of bathrooms.
- Neighbourhood.
- Availability status.
- Parking.
- Water availability.
- Internet availability.
- Security.
- Furnished or unfurnished.
- Pet-friendly.
- Distance from selected landmarks.

All filters must work against the sample dataset.

## 7. Naivasha neighbourhoods

Prepare geographic data for:

- Naivasha Town
- Kabati
- Kayole
- Kihoto
- Karagita
- Mirera
- South Lake
- Kinamba
- Maraigushu
- Mai Mahiu

Use verified geographic coordinates where available.

Do not invent exact addresses or represent sample properties as real listings.

## 8. Property details

Create a premium property details experience.

Include:

- High-quality image gallery.
- Fullscreen image viewing.
- Monthly rental price in KSh.
- Deposit requirements.
- Total estimated move-in cost.
- Property description.
- Bedroom and bathroom counts.
- Amenities.
- Availability status.
- Last availability confirmation.
- Approximate location.
- Neighbourhood information.
- Nearby amenities.
- Save property.
- Share property.
- Request viewing.
- Contact landlord.

Prepare optional support for video walkthroughs and 360-degree virtual tours.

Use licensed architectural photographs or clearly identified placeholders.

## 9. Vacancy management system

Design the application around individual rental units rather than ordinary property advertisements.

A building can contain multiple rental units.

Each unit can have one of the following statuses:

- Available
- Occupied
- Reserved
- Upcoming vacancy
- Unconfirmed

Every availability record must support:

- Last confirmed date.
- Available-from date.
- Verification status.
- Responsible landlord or caretaker.
- Availability history.

Design a configurable seven-day reconfirmation policy.

Expired confirmations must no longer display as recently confirmed vacancies.

## 10. Landlord portal

Build a complete interactive landlord dashboard prototype.

Include:

- Overview.
- Buildings.
- Rental units.
- Vacancies.
- Property listings.
- Media management.
- Viewing requests.
- Tenant enquiries.
- Analytics.
- Notifications.
- Settings.

### Dashboard functionality

- Create and edit buildings.
- Add rental units.
- Update vacancy status.
- Edit rental prices.
- Manage property amenities.
- Preview property listings.
- Manage sample viewing appointments.
- Display occupancy statistics.
- Display vacancy trends.
- Display listing performance.

Use Recharts for meaningful data visualizations.

Changes to sample rental availability should immediately update the public property discovery interface.

Persist appropriate prototype changes locally.

## 11. Tenant portal

Create interfaces for:

- Saved properties.
- Recently viewed properties.
- Viewing appointments.
- Property enquiries.
- Saved searches.
- Notification preferences.
- Account settings.

Allow users to save properties and manage their local prototype data without requiring a real backend.

## 12. Administration portal

Create a professional administration dashboard prototype.

Include:

- Platform overview.
- Landlord management.
- Property management.
- Listing moderation.
- Verification requests.
- Reported listings.
- Neighbourhood management.
- Platform analytics.
- Audit log interface.
- Settings.

Clearly distinguish prototype administration from actual secure authorization.

Prepare future role-based access control for tenants, landlords, caretakers, agents and administrators.

## 13. Mobile experience

Do not simply shrink the desktop interface.

Create a dedicated responsive mobile experience with:

- Fullscreen interactive map.
- Floating search bar.
- Compact filter controls.
- Swipeable property bottom sheet.
- Map and list view toggle.
- Touch-friendly price markers.
- Horizontal property galleries.
- Mobile-friendly viewing requests.
- Responsive landlord dashboard.
- Accessible navigation.

Optimize for affordable Android devices and slower mobile networks.

## 14. Application architecture

Use a scalable feature-based folder structure.

Separate:

- Components.
- Pages.
- Layouts.
- Design tokens.
- Feature modules.
- Map components.
- Animation components.
- Data models.
- API services.
- State management.
- Utility functions.
- Mock data.
- Validation schemas.
- Tests.

Create a repository or service abstraction so the sample data implementation can later be replaced by Supabase.

Do not tightly couple the UI to static JSON files.

Define TypeScript models for:

- Users
- Landlords
- Buildings
- Rental units
- Listings
- Neighbourhoods
- Property media
- Amenities
- Availability records
- Viewing appointments
- Saved properties
- Verification records
- Notifications
- Audit logs

## 15. Performance requirements

- Lazy-load heavy map and dashboard components.
- Optimize photographs.
- Use responsive images.
- Implement route-based code splitting.
- Avoid unnecessary JavaScript dependencies.
- Avoid unnecessary component re-renders.
- Respect prefers-reduced-motion.
- Provide skeleton loading states.
- Prevent layout shifts.
- Maintain smooth scrolling and interactions.
- Provide accessible keyboard navigation.
- Maintain readable contrast.
- Handle empty states and errors professionally.

Do not load Three.js unless a specific feature genuinely requires it.

## 16. GitHub Pages deployment

Configure the application for GitHub Pages deployment.

Include:

- Correct Vite base path configuration.
- GitHub Pages-compatible routing.
- GitHub Actions deployment workflow.
- Environment variable documentation.
- Production build configuration.
- README with setup and deployment instructions.

Ensure assets, navigation and routes work when deployed under a GitHub repository subpath.

GitHub Pages is only for the initial demonstration, not the final commercial SaaS infrastructure.

## 17. Development workflow

Work in the following order:

Phase 1: Inspect the workspace and establish the application architecture.

Phase 2: Create the design system, typography, colour palette and reusable components.

Phase 3: Build the premium public homepage.

Phase 4: Build the interactive map-first property discovery interface.

Phase 5: Implement property filtering, marker interactions and freehand geographic search.

Phase 6: Build property detail pages.

Phase 7: Build the landlord, tenant and administration portals.

Phase 8: Connect the interfaces through a shared prototype data layer.

Phase 9: Optimize mobile responsiveness, accessibility and performance.

Phase 10: Run automated tests and prepare GitHub Pages deployment.

## 18. Execution instructions

Do not merely explain how to build the application.

Implement it directly in the workspace.

Before writing code, inspect existing files and preserve any useful work.

Create a development plan and then execute it.

Install required dependencies.

Start the local development server.

Inspect the rendered application using available browser tools.

Test desktop and mobile layouts.

Verify that the map, property filters, polygon search, property selection, navigation and vacancy updates actually work.

Fix console errors, broken layouts and TypeScript errors.

Run the production build.

Do not claim that a feature works unless it has been implemented and tested.

At the end, provide:

- Project folder location.
- Local development URL.
- Commands to start the application.
- Implemented features.
- Test results.
- Production build status.
- GitHub deployment instructions.
- Remaining backend integration requirements.
- Known limitations.

The final result must look and behave like a premium PropTech startup, not a generic real estate template.

Prioritize exceptional design, working interactions and maintainable architecture.

Begin implementation.