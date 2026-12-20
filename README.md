#phoenix_big
Pebble watchface, now updated with current weather conditions

Aplite & Diorite (OG, Steel, and Pebble 2)- steps not on OG & Steel


![pebble_screenshot_2021-05-29_15-41-48](https://user-images.githubusercontent.com/39700835/120074444-e1262b80-c094-11eb-9b06-d4e260d64d70.png) 
![pebble_screenshot_2021-05-29_15-42-08](https://user-images.githubusercontent.com/39700835/120074446-e2575880-c094-11eb-911a-c2d00adcea42.png) 
![pebble_screenshot_2021-05-29_15-42-23](https://user-images.githubusercontent.com/39700835/120074447-e3888580-c094-11eb-8417-d70ba2a2d27f.png)

Chalk (Pebble Time Round)

![pebble_screenshot_2019-10-21_17-37-13](https://user-images.githubusercontent.com/39700835/120074453-e6837600-c094-11eb-8da2-a4183893411f.png)


Basalt (Pebble Time and Pebble Time Steel)

![pebble_screenshot_2019-10-21_17-52-40](https://user-images.githubusercontent.com/39700835/120074450-e4b9b280-c094-11eb-93bc-6ab6a0ac9276.png) 
![pebble_screenshot_2019-10-21_17-41-13](https://user-images.githubusercontent.com/39700835/120074459-edaa8400-c094-11eb-81cb-f84cbe36237b.png) 
![pebble_screenshot_2021-05-29_15-49-22](https://user-images.githubusercontent.com/39700835/120074608-8b05b800-c095-11eb-8318-f7782c0ef73b.png) 
![pebble_screenshot_2021-05-29_15-49-56](https://user-images.githubusercontent.com/39700835/120074618-922cc600-c095-11eb-9066-13820cb16156.png) 

Emery (Pebble Time 2)

![Emery](https://github.com/user-attachments/assets/d6772c4e-1690-4b8d-97cf-a6f89de182f9)

<img width="200" height="228" alt="pebble_screenshot_2025-12-31_11-45-23" src="https://github.com/user-attachments/assets/61368e29-6cdc-48fc-8586-cb49a90f8dc1" />
<img width="200" height="228" alt="pebble_screenshot_2025-12-31_11-45-37" src="https://github.com/user-attachments/assets/bb0f9cac-5a5d-40b8-b008-83a2b99ed621" />
<img width="200" height="228" alt="pebble_screenshot_2025-12-31_11-45-48" src="https://github.com/user-attachments/assets/701fde34-fc73-4dee-bcf7-87df5837bd3b" />


<img width="200" height="228" alt="pebble_screenshot_2025-12-31_11-49-39" src="https://github.com/user-attachments/assets/5ce37b66-e209-447f-94ac-cc79bbfdf52b" />
<img width="200" height="228" alt="pebble_screenshot_2025-12-31_11-51-13" src="https://github.com/user-attachments/assets/07a025a8-cca0-4176-9ef2-ca7b81c7420b" />
<img width="200" height="228" alt="pebble_screenshot_2025-12-31_11-52-22" src="https://github.com/user-attachments/assets/dbed0e2d-03bd-41fa-b40c-ba13c34f6a87" />

## Settings page

The settings page has Time, Weather, Day and Night tabs under a live preview of the watchface. The preview starts at 60% of the watch's size (tap it, or the arrows beside it, for full size), moves to a column on the left on a phone in landscape, and can show another model with "Preview watch model".
Day and Night each have a colour theme (or Custom colours), and each watch keeps its own settings
on the phone; the weather account, location and temperature unit are shared.

The themes are in `src/pkjs/themes.js`. The page's code, `src/pkjs/modifications.js`, is generated:
after changing `tools/modifications.tpl.js` or the themes, run `python3 tools/build_settings_page.py`
(needs fontTools: `pip install fonttools`).
