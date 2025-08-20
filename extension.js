// ESM-compatible extension for GNOME Shell 46+
import Gio from 'gi://Gio';
import { Extension } from 'resource:///org/gnome/shell/extensions/extension.js';

export default class PlainColorWallpaper extends Extension {
    enable() {
        // Use the schema declared in metadata.json
        this._settings = this.getSettings();

        this._applyColor();
        this._changedId = this._settings.connect('changed::color', () => this._applyColor());
    }

    disable() {
        if (this._changedId) {
            this._settings.disconnect(this._changedId);
            this._changedId = 0;
        }
        this._settings = null;
    }

    _applyColor() {
        const color = this._settings.get_string('color');

        // Write directly to the GNOME background settings
        const bg = Gio.Settings.new('org.gnome.desktop.background');
        bg.set_string('picture-uri', '');
        bg.set_string('picture-uri-dark', '');
        bg.set_string('primary-color', color);
        bg.set_string('color-shading-type', 'solid');
        bg.set_string('picture-options', 'none');
    }
}