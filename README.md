# Quillhaven Health: a deliberately inaccessible patient booking flow

An invented healthcare provider. It looks professional and a sighted mouse user can book an appointment from start to finish. With a screen reader or keyboard it falls apart. For demos only. Do not copy its code into real projects.

All providers, insurers, prices and people are invented. Nothing is sent or saved, and reloading resets everything. Do not type real information into it.

## Open it

Open `index.html` in a browser. There is nothing to install. The booking flow is `book.html`.

## The flow

1. Sign in (fake details already filled in)
2. Choose a provider
3. Pick a date and time
4. Your details and insurance
5. Health questions
6. Review and sign
7. Confirmation

## Presenter tools

- The "Fill this step with sample details" button at the top fills the current step. On the review step you still draw the signature.
- Add `?step=3` to the address to start partway. 1 is provider, 2 is time, 3 is details, 4 is health, 5 is review.
- Add `?hold=60` to shorten the held-time limit to 60 seconds. The warning then appears with 30 seconds left. The default is 5 minutes with a 60 second warning.
- Combine them, for example `book.html?step=2&hold=60`.
- A cookie bar and a chat bubble appear, as on real sites. The chat message pops up after 15 seconds.
- The focus outline is removed on purpose. Turn on the VoiceOver caption panel so your audience can follow.
- Rehearse once. Wording differs between screen readers and browsers.

## Whole site

- **2.4.2 Page Titled:** every page and step is "Quillhaven Health | Patient Portal".
- **2.4.1 Bypass Blocks:** "Skip to content" goes nowhere useful on the home page, and there is no main landmark.
- **2.4.4 Link Purpose:** the message, calendar and account icons in the header have no names.
- **2.4.7 Focus Visible:** no focus outline.
- **1.1.1 Non-text Content:** logo, portraits and pictures have no text alternative.
- **2.4.3 Focus Order:** the cookie bar covers the page but sits at the very end of the reading order.

## Home

- **4.1.3 Status Messages:** the urgent care wait time changes every 8 seconds without a word.
- **2.4.4 Link Purpose:** three links all say "Learn more".

## Booking: every step

- **2.4.3 Focus Order and 4.1.3 Status Messages:** choosing Continue swaps the content, but focus is not moved and nothing is announced. This is the biggest one to demonstrate.
- **1.4.1 Use of Color and 1.3.1 Info and Relationships:** the step indicator shows the current step by colour only.
- **2.1.1 Keyboard and 4.1.2 Name, Role, Value:** Continue, Back, choices and tick boxes are not real controls. Tab skips them.
- **4.1.3 Status Messages and 1.3.1 Info and Relationships:** errors appear in red under fields, are not announced and are not linked to their fields. Press Sign in or Continue with something empty.
- **4.1.3 Status Messages:** the "Your visit" panel fills in silently.

## Sign in

- **1.3.1 Info and Relationships and 3.3.2 Labels or Instructions:** email and password rely on placeholders, which vanish once filled. The six code boxes have no labels.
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
