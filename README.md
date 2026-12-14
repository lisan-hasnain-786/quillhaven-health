# Quillhaven Health: a deliberately inaccessible healthcare website

An invented healthcare provider. It looks professional and a sighted mouse user can use it and book an appointment. With a screen reader or keyboard it falls apart. For demos only. Do not copy its code into real projects.

**Invented demo. Quillhaven Health is not a real healthcare provider. Do not enter real information.**

The website itself does not say this, so that it looks realistic during a demo. Tell your audience it is a demo.

All providers, insurers, prices and people are invented. It is not a real healthcare provider. Nothing is sent or saved, and reloading resets everything. Do not type real information into it.

## Open it

Open `index.html` in a browser. There is nothing to install.

- `index.html`: home, with most of the failures
- `services.html`, `providers.html`, `locations.html`: shorter pages
- `book.html`: the booking flow

## The booking flow

1. Sign in (type any made-up email and password, and any six digits)
2. Choose a provider
3. Pick a date and time
4. Your details and insurance
5. Health questions
6. Review and sign
7. Confirmation

## Presenter tools

- Safety switch: open `index.html?motion=off` to stop the home page motion, for example if someone watching is sensitive to it.
- Add `?step=3` to the address to start partway. 1 is provider, 2 is time, 3 is details, 4 is health, 5 is review.
- Add `?hold=60` to shorten the held-time limit to 60 seconds. The warning then appears with 30 seconds left. The default is 5 minutes with a 60 second warning.
- Combine them, for example `book.html?step=2&hold=60`.
- On the details step, any member ID shaped like ABC-123456 is accepted.
- A cookie bar appears on every page. A chat bubble on the booking page shows a message after 15 seconds.
- Press Escape to close any pop-up window.
- The home page has most of the failures. Start there.
- The focus outline is removed on purpose. Turn on the VoiceOver caption panel so your audience can follow.
- Rehearse once. Wording differs between screen readers and browsers.

## Home page

### Carousel

- **2.2.2 Pause, Stop, Hide:** slides change every 5 seconds for 15 seconds, with no pause control.
- **1.4.5 Images of Text and 1.1.1 Non-text Content:** flu shot times, late opening and holiday closure exist only inside pictures.
- **2.1.1 Keyboard:** the three dots work only with a mouse.
- **2.4.4 Link Purpose:** each slide link is an unnamed arrow.
- **2.5.8 Target Size:** the dots are 9 pixels wide with small gaps.

### Buttons and pop-up windows

- **4.1.2 Name, Role, Value:** Pay a bill is just "button".
- **4.1.2 Name, Role, Value:** pop-up windows are not announced as dialogs, and their close button is called "X".
- **2.4.3 Focus Order:** opening a pop-up with a button does not move focus to it. It sits at the very end of the page.
- **3.3.2 Labels or Instructions:** pop-up fields rely on placeholders.

### Tables

- **1.3.1 Info and Relationships, live wait times:** column titles are ordinary bold cells, and random values are marked as headers.
- **1.3.1 Info and Relationships, opening hours:** the column titles are in a separate table, and Monday to Friday times are marked as headers.
- **1.3.1 Info and Relationships, visit costs:** the column titles look like they are at the top but come last in the code, and the data rows claim to be headers. Move down a column with VoiceOver table commands.

### Status messages that stay silent

- **4.1.3:** the news bar changes every 7 seconds.
- **4.1.3:** appointments open, urgent care wait and the wait time table change every 8 seconds.
- **4.1.3:** choosing an insurer shows "in network".
- **4.1.3:** choosing a symptom shows advice. Choose "Chest pain" to show "Call 911 now" going unheard.
- **4.1.3:** opening a common question shows the answer far from the question.
- **4.1.3:** messages such as "Refill requested" appear and vanish.

### Links, headings and controls

- **2.4.4 Link Purpose:** clinician photos are links with no name, and three links say "Learn more".
- **2.4.6 Headings and Labels and 1.3.1:** headings include "Today" and "Info" at jumping levels. Card titles are not headings.
- **2.1.1 Keyboard and 4.1.2:** symptom choices and common questions cannot be reached with Tab.
- **3.3.2 Labels or Instructions:** the insurer list has no label.
- **1.4.1 Use of Color:** the chosen symptom is shown by colour only.

### Color contrast

- **1.4.3 Contrast (Minimum):** the flu shot banner is white and cream text on amber.
- **1.4.3 Contrast (Minimum):** header links, the ticker, the hero text, quick action labels, service descriptions and clinician specialties are pale.
- **1.4.3 Contrast (Minimum), every page:** footer text and links are dim on dark teal.
- **1.4.11 Non-text Contrast:** header icons, quick action icons, card and field borders and symptom choices are barely visible.

### Meaning shown by color alone

- **1.4.1 Use of Color:** clinic status is only a green, amber or red dot.
- **1.4.1 Use of Color:** wait times turn green, amber or red to mean how busy a clinic is.
- **1.4.1 Use of Color:** a green or red ring round a clinician photo means open or waitlist.
- **1.4.1 Use of Color:** the "see what we treat" link looks exactly like the text around it.

### Animation

- **2.2.2 Pause, Stop, Hide:** the ticker, headline word, pulsing button, bobbing picture, heartbeat line, breathing status dots and carousel run for 15 seconds with no pause control. Reload the page to see them again.
- **2.3.3 Animation from Interactions (level AAA):** cards slide up as you scroll, and the system "reduce motion" setting is ignored everywhere.
- **2.3.1 Three Flashes:** this one passes on purpose. Nothing flashes more than three times a second.

## Images

- **1.1.1 Non-text Content, no alt text:** the emergency signs graphic (no alt attribute) and the step-free entrance map (empty alt).
- **1.1.1, alt text is the file name:** the logo, the main picture, the first slide, the clinician photos and the holiday closures graphic.
- **1.1.1, meaningless alt text:** the blood test instructions say "graphic" and the second slide says "banner".
- **1.4.5 Images of Text:** all of those notices exist only as pictures.

## Focus order and visibility on the home page

- **2.4.3 Focus Order:** the five quick actions and the four clinician cards are shown in a different order from the Tab order, so the focus ring jumps around.
- **2.4.3 Focus Order:** the cookie banner is last in the code and never announced. Tab goes to Accept, then Decline, although Decline is shown first.
- **2.4.11 Focus Not Obscured:** the cookie banner covers focused items near the bottom of the window.
- **2.4.7 Focus Visible:** there is a clear ring in the middle of the page, but none on the header menus, quick actions, "Learn more" links or cookie buttons, and only a very faint one in the footer.

## Focus problems

Start here for a keyboard demo. Press Tab on the home page.

- **2.4.1 Bypass Blocks and 2.4.3 Focus Order:** the skip link scrolls to the content and draws a focus ring there, but real focus stays on the hidden link. The next Tab goes to the footer.
- **2.4.3 Focus Order:** after the skip link, Tab jumps down to the first "Read more" link in the footer, then back to the top.
- **2.1.2 No Keyboard Trap:** the newsletter box in the footer holds Tab. Shift + Tab gets out.
- **2.4.3 Focus Order:** Tab goes into a hidden off-screen menu, so focus seems to vanish.
- **2.4.3 Focus Order:** closing a pop-up, opening a common question or choosing an insurer sends focus back to the top.
- **3.2.1 and 2.4.3:** a survey opens by itself after 45 seconds and pulls focus into it. Escape closes it.
- **4.1.2 and 2.4.3:** "Book an appointment" is announced as a link but opens a pop-up, and focus stays behind it.

## More common problems

- **4.1.2 and 2.5.3 Label in Name:** header buttons are called "Button 2", "Click here" and "Search" (it opens sign in). The Refill button is called "Submit".
- **1.1.1 Non-text Content:** the main picture's description is a file name.
- **2.1.1 Keyboard:** the Call button and the carousel dots cannot be reached with Tab.
- **1.3.1:** there is an empty heading.
- **2.4.4 Link Purpose:** the flu shot link says "Click here" and opens a new tab without warning.
- **2.4.4 Link Purpose:** five more links on the home page all say "Click here" and go to different places.

## Header and footer, every page

- **4.1.2 Name, Role, Value:** Services, Providers and Locations are buttons that never say collapsed or expanded.
- **3.2.1 On Focus:** their submenus open just by tabbing to them, adding links without warning, and close when focus leaves.
- **4.1.2 Name, Role, Value:** search, menu and share are just "button".
- **2.4.4 Link Purpose:** three footer links say "Read more" and three social links have no name.
- **4.1.3 Status Messages:** "Link copied" and the newsletter thank-you are silent.

## Whole site

- **2.4.2 Page Titled:** every page and step is just "Portal".
- **2.4.1 Bypass Blocks:** there is no main landmark, and the skip link does not move focus.
- **2.4.7 Focus Visible:** no focus outline on the other pages.

## Other pages

- **Services, 1.3.1:** the lab table has no real column headers.
- **Providers, 2.4.6:** six identical "View" buttons.
- **Locations, 1.3.1 and 1.1.1:** the table's column titles look like they are at the top but are read last, and the map has no text alternative.

## Booking: every step

- **2.4.3 Focus Order and 4.1.3 Status Messages:** choosing Continue swaps the content, but focus is not moved and nothing is announced. This is the biggest one to demonstrate.
- **1.4.1 Use of Color and 1.3.1 Info and Relationships:** the step indicator shows the current step by colour only.
- **2.1.1 Keyboard and 4.1.2 Name, Role, Value:** Continue, Back, choices and tick boxes are not real controls. Tab skips them.
- **4.1.3 Status Messages and 1.3.1 Info and Relationships:** errors appear in red under fields, are not announced and are not linked to their fields. Press Sign in or Continue with something empty.
- **4.1.3 Status Messages:** the "Your visit" panel fills in silently.

## Sign in

- **1.3.1 Info and Relationships and 3.3.2 Labels or Instructions:** email and password rely on placeholders, which vanish when you type. The six code boxes have no labels.
- **1.3.5 Identify Input Purpose:** email has no autocomplete value.
- **4.1.2 Name, Role, Value:** the password is only visually masked. A screen reader may read it aloud.

## Choose a provider

- **4.1.3 Status Messages:** typing in search, or changing specialty, changes results silently.
- **4.1.2 Name, Role, Value:** the specialty menu is not announced as a menu.
- **2.4.6 Headings and Labels:** six buttons all say "Select".
- **1.4.1 Use of Color:** "Accepting new patients" is only a green dot.
- **1.1.1 Non-text Content:** star ratings are read as symbols, and the video visit icon has no name.
- **2.1.1 Keyboard and 1.4.13 Content on Hover or Focus:** the information tips open on mouse hover only and Escape does not close them.

## Pick a time

- **1.3.1 Info and Relationships:** the calendar is loose numbers. No month or weekday goes with a date.
- **1.4.1 Use of Color and 4.1.2 Name, Role, Value:** available, unavailable and selected dates differ only visually.
- **2.4.4 Link Purpose:** the month arrows have no useful name.
- **4.1.3 Status Messages:** times appear silently, then get taken every 6 seconds while you listen.
- **2.2.1 Timing Adjustable:** a chosen time is held for 5 minutes. The warning is not announced or focused, and then you are sent back.

## Details and insurance

- **1.3.1 Info and Relationships and 3.3.2 Labels or Instructions:** visible labels are not connected to any field. The date lists say only "MM", "DD" and "YYYY".
- **3.2.2 On Input:** the phone boxes move focus on their own.
- **4.1.2 Name, Role, Value:** "Sex assigned at birth" never says which option is selected.
- **3.3.3 Error Suggestion:** "Invalid format" does not say what the member ID should look like.
- **1.1.1 Non-text Content:** the help on finding your member ID is a picture, shown on hover.

## Health questions

- **4.1.3 Status Messages:** answer "Yes" to chest pain. "Call 911 now" appears and nothing is spoken. This is the most serious one.
- **4.1.2 Name, Role, Value:** Yes and No never say which is chosen, and the tick boxes never say checked.
- **4.1.3 Status Messages:** "Yes" to medicines adds a new box without a word.
- **2.1.1 Keyboard and 1.4.1 Use of Color:** the pain scale is eleven unnamed colour blocks.

## Review and sign

- **1.3.2 Meaningful Sequence:** read through it. You hear every label, then every value, then a run of "Edit" links.
- **2.4.4 Link Purpose:** every link says "Edit".
- **2.1.1 Keyboard:** the consent text box scrolls only with a mouse or touch in some browsers, and the signature can only be drawn.
- **3.3.7 Redundant Entry:** you must type your date of birth again.
- **1.4.3 Contrast:** consent text and helper text are pale.

## Confirmation

- **4.1.3 Status Messages:** the loading spinner, the result and the pop-up messages are silent.
- **1.1.1 Non-text Content:** the reference number cannot be read at all.
- **1.1.1 Non-text Content and 4.1.2 Name, Role, Value:** the calendar, print and download buttons are unnamed pictures.
- **2.2.1 Timing Adjustable:** pop-up messages vanish after a few seconds.
