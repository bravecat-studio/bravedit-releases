# 제3자 소프트웨어 고지

BRAVEDIT이 사용하거나 함께 배포하는 구성요소입니다. 정확한 배포 버전과 해시는 패키지의 `sbom.cdx.json`,
`tools/versions.json`에 기록됩니다.

| 구성요소 | 버전 | 라이선스 | 사용 방식 |
|---|---|---|---|
| Qt (Core, Gui, Widgets, Sql, Network, Multimedia, Svg 등) | 6.8.3 | LGPL-3.0 | 동적 링크(DLL 교체 가능), 수정하지 않음 |
| FFmpeg | BtbN `win64-lgpl` 빌드 | LGPL-3.0 이상 | 별도 실행 파일로 실행. 링크하지 않음, 수정하지 않음 |
| FFmpeg 라이브러리(`avcodec` 등 DLL) | Qt 6.8.3에 포함된 빌드 | LGPL-2.1 이상 | Qt Multimedia 플러그인이 동적으로 사용. 수정하지 않음 |
| whisper.cpp / ggml | 1.9.6 (b5907) | MIT | 별도 실행 파일로 실행 |
| llama.cpp / ggml | b13810 | MIT | 별도 실행 파일(`llama-completion`)로 실행 |
| Qwen3 4B / 1.7B 모델 가중치 | GGUF Q4_K_M 변환본 | Apache-2.0 | 배포본에 포함하지 않음. 사용자가 앱에서 내려받음 |
| PICO 얼굴 검출 데이터(`facefinder`) | pigo v1.6.0에 든 파일 | MIT | 실행 파일에 내장 |
| OpenAI Whisper 모델 가중치 | ggml 변환본 | MIT | 배포본에 포함하지 않음. 사용자가 앱에서 내려받음 |
| SQLite | Qt에 포함된 버전 | Public Domain | Qt SQL 드라이버 |
| Inno Setup | CI 러너에 설치된 버전 | Inno Setup License | 설치·제거 프로그램 |
| Microsoft Visual C++ 런타임 | MSVC 2022 | Microsoft 재배포 조건 | DLL 동봉 |

- Qt 소스: <https://download.qt.io/official_releases/qt/6.8/6.8.3/> (Qt와 함께 배포되는
  FFmpeg DLL의 빌드 설정과 소스 버전도 이 소스의 `qtmultimedia`에 있음)
- 라이선스 전문: `licenses` 폴더의 `LGPL-3.0.txt`, `GPL-3.0.txt`, `LGPL-2.1.txt`
- FFmpeg 소스와 빌드 스크립트: <https://ffmpeg.org/download.html>, <https://github.com/BtbN/FFmpeg-Builds> ·
  라이선스 전문은 패키지의 `tools/ffmpeg/LICENSE.txt`

- Qwen3 모델 카드와 라이선스: <https://huggingface.co/Qwen/Qwen3-4B-GGUF>, <https://huggingface.co/ggml-org/Qwen3-1.7B-GGUF>

## MIT License — whisper.cpp / llama.cpp / ggml / PICO / pigo

- whisper.cpp, llama.cpp, ggml: Copyright (c) 2023-2026 The ggml authors
- PICO(<https://github.com/nenadmarkus/pico>): Copyright (c) 2013 Nenad Markus
- pigo(<https://github.com/esimov/pigo>): Copyright (c) 2018 Endre Simo. `ai/vision/face_detector.cpp`는 이 구현의 데이터 형식과
  판정 방식을 따라 C++로 새로 작성했다.

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated
documentation files (the "Software"), to deal in the Software without restriction, including without limitation the
rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit
persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the
Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE
WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR
COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR
OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
