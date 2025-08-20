imports.gi.versions.Gtk = '4.0';
imports.gi.versions.Adw = '1';

const { Gtk, Gdk, Gio, Adw } = imports.gi;

export default class Preferences {
    constructor(metadata) {
        this._settings = new Gio.Settings({
            schema: 'org.gnome.desktop.background',
        });
    }

    fillPreferencesWindow(window) {
        let page = new Adw.PreferencesPage();
        window.add(page);

        let group = new Adw.PreferencesGroup({
            title: "Plain Color Wallpaper",
        });
        page.add(group);

        let row = new Adw.ActionRow({
            title: "Select a color",
        });
        group.add(row);

        let colorButton = new Gtk.ColorButton({ use_alpha: false });

        try {
            let cur = this._settings.get_string('primary-color');
            if (cur) {
                let rgba = new Gdk.RGBA();
                if (rgba.parse(cur))
                    colorButton.set_rgba(rgba);
            }
        } catch (e) {
            log('PlainColorWallpaper prefs: could not read primary-color: ' + e);
        }

        colorButton.connect('color-set', (btn) => {
            let rgba = btn.get_rgba();
            let r = Math.round(rgba.red * 255).toString(16).padStart(2, '0');
            let g = Math.round(rgba.green * 255).toString(16).padStart(2, '0');
            let b = Math.round(rgba.blue * 255).toString(16).padStart(2, '0');
            let hex = `#${r}${g}${b}`;

            try {
                this._settings.set_string('primary-color', hex);
                this._settings.set_string('color-shading-type', 'solid');
                this._settings.set_string('picture-uri', '');
                this._settings.set_string('picture-uri-dark', '');
                this._settings.set_string('picture-options', 'none');
            } catch (e) {
                log('PlainColorWallpaper prefs: error while writting settings: ' + e);
            }
        });

        row.add_suffix(colorButton);
        row.activatable_widget = colorButton;
    }
}
