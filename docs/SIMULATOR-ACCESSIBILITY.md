# Settings Simulator Keyboard and Assistive-Technology Behavior

The browser simulator supports Arrow Up/Down to move through a settings page, Home/End to jump to the first/last item, Enter/Space to activate and Escape/Backspace to return or dismiss the demo dialog.

The selected item exposes `aria-current` and an accessible label that includes its displayed value. Arrow/Home/End navigation restores DOM focus to the selected button after the list rerenders, preventing keyboard focus from falling back to the document body.

The Node model test checks these contracts statically. This is a browser-demo accessibility improvement only; it does not change Vita hardware settings or imply device integration.
