import os
import webview

base_dir = os.path.dirname(os.path.abspath(__file__))
html_file = os.path.join(base_dir, "index.html")


class WidgetApi:
    def __init__(self):
        self.window = None
        self.html_file = None

    def close_window(self):
        if self.window is not None:
            self.window.destroy()

    def reload_window(self):
        if self.window is not None and self.html_file:
            self.window.load_url(self.html_file)


api = WidgetApi()
api.html_file = html_file

window = webview.create_window(
    title="Pixie Calculator",
    url=html_file,
    width=340,
    height=500,
    frameless=True,
    transparent=True,
    on_top=True,
    easy_drag=True,
    js_api=api,
)

api.window = window

webview.start()