
# Tripora — Project Specification

## 1. Project Overview

Project Name: Tripora (تريبورا)

Project Type: Travel Consultation and Planning Website.

Goal:
Build a professional Arabic website that helps users plan
their trips, estimate travel expenses, explore destinations,Honeymoon planning.
and book personalized travel consultations.

Target Audience:
- Young travelers.
- Families.
- Couples.
- Budget-conscious travelers.

Development Methodology:
Spec-Driven Development (SDD) using AI-assisted Vibe Coding.

## 2. Technology Stack and Guardrails

- React with Vite.
- JavaScript.
- Tailwind CSS.
- Lucide React icons.
- Web3Forms for consultation requests.
- WhatsApp integration.
- GitHub for version control.
- Vercel for deployment.

Requirements:
- Frontend-only architecture.
- Arabic interface with RTL direction.
- Fully responsive design.
- Reusable and organized components.
- Accessible forms and navigation.
- No paid APIs.
- No database or authentication required.
- Provide fallback images when external images fail.
- Never display fake booking success messages.

## 3. Visual Identity

Brand Name: Tripora | تريبورا

Design Style:
Modern, elegant, welcoming, and travel-inspired.

Color Palette:
- Background: #F7F9F8
- Cards: #FFFFFF
- Primary Text: #123B45
- Secondary Text: #64748B
- Primary Accent: #14B8A6
- Secondary Accent: #E9B872
- Primary Button: #0F766E

Typography:
- Arabic font: Tajawal.
- Clear headings and readable body text.

Design Elements:
- Rounded cards.
- Soft shadows.
- High-quality travel photography.
- Subtle animations.
- Consistent spacing.
- Responsive navigation.

## 4. Functional Requirements

### FR-01: Navigation Bar

Include:
- Tripora logo.
- Home.
- Services.
- Destinations.
- Trip Planner.
- How It Works.
- Consultation Booking.
- Responsive mobile navigation.

### FR-02: Hero Section

Include:
- Attractive travel-themed image.
- Arabic headline.
- Short introduction.
- Primary consultation booking button.
- Secondary trip planning button.

### FR-03: Services Section

Display six consultation services:

1. Destination consultation.
2. Personalized itinerary planning.
3. Travel budget planning.
4. Family travel consultation.
5. Adventure and exploration travel planning.
6. Budget travel consultation.

Each service must include an icon, description,
and consultation booking button.

### FR-04: Interactive Trip Planner

Allow users to select:

- Destination.
- Trip duration: 3–15 days.
- Number of travelers: 1–10.
- Budget: 100–100000 USD.
- Accommodation level.
- Travel interests.

Supported destinations and estimated daily costs
per person:

- Turkey: $65.
- Egypt: $40.
- Dubai: $110.
- Maldives: $180.
- Malaysia: $55.
- Switzerland: $220.

Base cost distribution:

- Accommodation: 40%.
- Food: 25%.
- Transportation: 15%.
- Activities: 20%.

Accommodation multipliers:

- Economy: 0.75.
- Standard: 1.0.
- Luxury: 1.8.

Apply the multiplier only to accommodation costs.

Formula:

Total Cost =
Daily Base Cost × Days × Travelers
× (0.60 + 0.40 × Accommodation Multiplier)

Features:
- Calculate estimated travel expenses.
- Display cost breakdown.
- Compare estimated cost with user budget.
- Generate a personalized daily itinerary.
- Transfer the generated plan to the booking form.
- Invalidate the previous plan when inputs change.

Itinerary rules:
- First day includes arrival.
- Last day includes departure.
- Generate exactly the selected number of days.
- Use local destination and interest templates.
- Do not require an external AI API.

All prices must be clearly labeled as estimates.
International flights are excluded.

### FR-05: Destinations and How It Works

Display destination cards with:
- Destination image.
- Destination name.
- Short description.
- Estimated daily cost.
- Relevant travel interests.
- Trip planning button.

Include destination filtering.

Explain the consultation process:

1. Choose a service.
2. Submit a consultation request.
3. Receive confirmation and coordinate the appointment.

Do not invent customer reviews or business statistics.

### FR-06: Consultation Booking Form

Required fields:
- Full name: 3–80 characters.
- Email address.
- Phone number: 8–15 digits.
- Consultation service.
- Preferred consultation date.
- Preferred time window.
- Privacy consent.

Optional fields:
- Destination.
- Expected travel date.
- Additional message: maximum 1000 characters.
- Generated trip plan.

Validation:
- Prevent empty required fields.
- Validate email and phone number.
- Prevent past consultation dates.
- Display Arabic validation messages.
- Prevent duplicate submissions while submitting.

### FR-07: Footer

Include:
- Tripora brand.
- Short brand description.
- Navigation links.
- Configured contact information.
- Privacy information.
- Copyright notice.

## 5. Integrations and Data Contract

### Web3Forms Integration

Endpoint:
https://api.web3forms.com/submit

Method: POST

Environment variable:
VITE_WEB3FORMS_ACCESS_KEY

Include:
- Access key.
- Form fields.
- Generated trip plan when available.
- Hidden botcheck field.

Form states:
- Idle.
- Submitting.
- Success.
- Error.

Only display success when the API response is
successful and confirms success.

Use a 15-second request timeout.

Preserve form data if submission fails.

Do not store personal information in localStorage.

### WhatsApp Integration

Environment variable:
VITE_WHATSAPP_NUMBER

Generate a WhatsApp message containing consultation
details and encode it safely in the URL.

Disable or hide WhatsApp functionality if no
valid phone number is configured.

### Contact Configuration

Environment variable:
VITE_CONTACT_EMAIL

Do not invent contact information.

## 6. Acceptance Criteria

AC-01:
The website displays correctly in Arabic RTL.

AC-02:
The website is responsive on mobile, tablet,
and desktop devices.

AC-03:
All navigation links, service buttons,
and destination filters work correctly.

AC-04:
The trip calculator produces accurate results.

Test cases:
- Turkey, 5 days, 2 travelers, standard: $650.
- Turkey, 5 days, 2 travelers, luxury: $858.
- Egypt, 3 days, 1 traveler, economy: $108.

AC-05:
The itinerary contains the selected number of days
and transfers correctly to the booking form.

AC-06:
The consultation form validates input and handles
real submission success and failure correctly.

AC-07:
The production build succeeds without errors,
and the website is ready for GitHub and Vercel.

## 7. Premium Design and User Experience

### FR-08: Dark and Light Mode

- Provide a theme toggle in the navigation bar.
- Support light and dark themes across all sections.
- Detect the system theme on the first visit.
- Save the user's theme preference in localStorage.
- Use smooth theme transitions.
- Maintain accessible text contrast.

Dark Mode Color Palette:
- Background: #081C23
- Cards: #102D36
- Primary Text: #F1F5F9
- Secondary Text: #CBD5E1
- Primary Accent: #14B8A6
- Secondary Accent: #E9B872

### FR-09: Premium Hero Experience

- Full-width cinematic travel photography.
- Automatic and manual image slider.
- Smooth image transitions.
- Slide navigation indicators.
- Pause automatic rotation on interaction.
- Respect reduced-motion preferences.
- Glassmorphism design elements.
- Clear consultation and planning buttons.

### FR-10: Premium Service Cards

- Include high-quality travel photographs.
- Use meaningful icons for each service.
- Add elegant hover animations.
- Maintain consistent card dimensions.
- Support both dark and light themes.
- Provide image loading fallbacks.
- Replace honeymoon planning with adventure
  and exploration travel planning.

### FR-11: Enhanced Destination Experience

- Display attractive destination photography.
- Show estimated daily travel costs.
- Add interactive destination filters.
- Display travel interest tags.
- Allow direct selection in the trip planner.

### FR-12: Enhanced Trip Planner

- Provide an intuitive interactive interface.
- Display budget breakdown using visual charts.
- Generate personalized daily itineraries.
- Display budget comparison results.
- Transfer selected plans to the consultation form.

### FR-13: Enhanced User Experience

- Smooth scrolling.
- Back-to-top button.
- Responsive mobile navigation.
- Accessible keyboard navigation.
- Subtle scroll animations.
- Loading and error states where appropriate.
- Optimized images and lazy loading.
- Consistent spacing and typography.
- No fake reviews or statistics.
- No unnecessary paid services.

## 8. Additional Acceptance Criteria

AC-08:
Dark and light themes work across all sections
and persist after refreshing the page.

AC-09:
Hero slider supports automatic and manual navigation.

AC-10:
Service and destination images display correctly
with fallback behavior when loading fails.

AC-11:
Animations remain smooth and respect accessibility
and reduced-motion preferences.

AC-12:
All existing functional requirements remain working
after the visual enhancements.
