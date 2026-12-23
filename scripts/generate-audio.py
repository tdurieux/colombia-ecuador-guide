"""Generate the English destination, sight and activity guides locally, without a runtime TTS service.

Download kokoro-v1.0.onnx and voices-v1.0.bin from
https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0
outside the repository. With Node and Python 3.12 installed, run
  uv run --script scripts/generate-audio.py /path/to/models
"""
# /// script
# requires-python = ">=3.12,<3.13"
# dependencies = ["kokoro-onnx==0.6.1", "imageio-ffmpeg==0.8.2", "numpy==2.5.5", "onnxruntime==1.32.0"]
# ///
import argparse
from concurrent.futures import ProcessPoolExecutor, as_completed
import hashlib
import json
from pathlib import Path
import re
import subprocess
import shutil

import imageio_ffmpeg
import numpy as np
import onnxruntime as rt
from kokoro_onnx import Kokoro

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "audio"
RATE = 24000
# Rowan is our custom blend of three US English Kokoro voices.
ROWAN = {"am_michael": 0.58, "am_eric": 0.24, "am_fenrir": 0.18}

# Keep the narrator's voice, switching phonetic dictionaries for Spanish names.
SPANISH = """
Jaboque|camellones|Gonzalo Jiménez de Quesada|Santafé|Bogotazo|Chapinero|Ciudad Bolívar|TransMilenio|TransMiCable|carrera|calle|Teusaquillo|La Perseverancia|El Tunal|Usaquén|Chorro de Quevedo|
Caldas|Herveo|bahareque|Antioquia|Manizaleños|Ruiz|Pácora|Honda|Villamaría|Plaza de Bolívar|Guadua|Guardianas de la Ladera|tapia pisada|
Berrío|Plaza Berrío|Junín|Palacé|Prado|San Javier|La Escombrera|Juan Bobo|Medellín|EPM|Antioqueño|Bello|Envigado|San Antonio|El Poblado|José María Villa|
Bocachica|Carlos III|Pedro Romero|Chambacú|Bazurto|Barú|San Felipe de Barajas|San Diego|Calamarí|La Matuna|Cartagena de Indias|La Boquilla|
Bastidas|Gaira|Manzanares|Bonda|Ciénaga|Kogui|Arhuaco|Wiwa|Kankuamo|Camellón|El Rodadero|Puebloviejo|Chimila|Ciénaga Grande|Bocas de Ceniza|Puerto Colombia|Sabanilla|caños|Aduana|Las Flores|Gran Malecón|Cumbiamba|cumbia|marimonda|garabato|
Panecillo|Machángara|San Roque|La Mariscal|La Alameda|San Diego|Guápulo|San Sebastián|Mariana de Jesús|La Ronda|Quito|Sebastián de Benalcázar|Guayllabamba|San Blas|Quitumbe|El Labrador|San Agustín|Mariscal Sucre|Avenida Diego de Almagro|Chimbacalle|
Guapondelig|Tumipampa|Huayna Cápac|Gil Ramírez Dávalos|Yanuncay|Tarqui|Machángara|San Joaquín|El Vado|Calle Larga|Turi|Gualaceo|toquilla|Cuenca|plaza|cabildo|Banco de la República|
Bogotá|Monserrate|Avenida Jiménez|Eje Ambiental|San Francisco|Muisca|La Candelaria|
Plaza de Bolívar|Jorge Eliécer Gaitán|Rogelio Salmona|Torres del Parque|Santamaría|
Virgilio Barco|Gabriel García Márquez|El Niño|Museo del Oro|Santander|Botero|santafereño|obleas|
Manizales|Chipre|Colonizadores|Nevado del Ruiz|Brisas|Valle de las Tumbas|Mariquita|
Torre de Herveo|El Cable|Recinto del Pensamiento|Simón Vélez|guadua|
Medellín|Metrocable|Santo Domingo|Aburrá|Parque Arví|Sergio Fajardo|Alejandro Echeverri|
Universidad|Parque Explora|Felipe Uribe|Parque de los Deseos|Orquideorama|Moravia|
María Elvira Madriñán|Marco Aurelio Montes|Agustín|Plaza Botero|Comuna 13|Orión|
Museo de Antioquia|Fernando|Débora Arango|Minorista|buñuelo|
Cartagena de Indias|Cartagena|La Popa|Pedro de Heredia|Antonio de Arévalo|Castillo de San Felipe|
Claver|San Basilio de Palenque|Puerta del Reloj|Plaza de la Aduana|Palacio de la Inquisición|
Getsemaní|Plaza de la Trinidad|Manga|Bocagrande|Zenú|Alejandro Obregón|Las Bóvedas|
Santa Marta|Sierra Nevada|Minca|Taganga|Playa Grande|Rodrigo de Bastidas|Tairona|
Simón Bolívar|Quinta de San Pedro Alejandrino|Teyuna|Parque de los Novios|
Barranquilla|Magdalena|Vía 40|El Prado|Plaza de la Paz|María Reina|Barrio Abajo|
Museo del Carnaval|Cáceres|Estadio Metropolitano|Gran Parada de Tradición|Comparsas|
Joselito|sancocho de guandú|butifarra|
Quito|Pichincha|TelefériQo|Cruz Loma|La Compañía de Jesús|Basílica del Voto Nacional|
Teatro Politécnico|Milton Barragán|Barragán|Templo de la Dolorosa|Bellavista|Vicachá|valorización|Carrera Séptima|San Victorino|Avenida Colón|La Sabana|María Atuesta Ortiz|Urbano Ripoll|Doménico Parma|Guayasamín|
Capilla del Hombre|Carolina|Uribe|Casa del Alabado|Calle Cuenca|
Cuenca|Mirador de Turi|El Barranco|Tomebamba|Cañari|Pumapungo|Parque Calderón|
Remigio Crespo Toral|Casa de la Cultura|Calle Larga|Mercado 10 de Agosto|
Centro Cultural|Zipaquirá|Santa Rosa de Cabal|Filandia|Parque Central|Calle del Tiempo Detenido|
María Inmaculada|Salento|Calle Real del Medio|Calle Real|Nuestra Señora del Carmen|Valle de Cocora|
Cocora|Riosucio|San Sebastián|Parque Biblioteca Santo Domingo Savio|Biblioteca España|San Javier|
Palacio de la Cultura|Centro de Desarrollo Cultural de Moravia|Guatapé|Piedra del Peñol|Peñol|
Calle del Recuerdo|zócalos|Plazoleta de los Zócalos|Museo Histórico Comunitario|Jardín|Jericó|
Barichara|Camino Real|Guane|Santa Bárbara|Chicamocha|Jordán|San Pedro Claver|Museo de Arte Moderno|
Convento de La Popa|Islas del Rosario|Bocachica|Ciudad Perdida|Tayrona|Cabo San Juan del Guía|
Villa de Leyva|Plaza Mayor|Casa Terracota|Santo Ecce Homo|Museo El Fósil|El Infiernito|Casa Museo Acuña|
Leticia|Puerto Nariño|Fundación Natütama|San Andrés|Providencia|La Loma|Guatavita|Chingaza|
San Agustín|Fuente de Lavapatas|Lavapatas|Alto de los Ídolos|Alto de las Piedras|Tatacoa|Cuzco|
Villavieja|Mompox|La Albarrada|Sierra Nevada del Cocuy|Cocuy|Púlpito del Diablo|Nuquí|Bahía Solano|
Templo Nacional La Dolorosa|La Carolina|Otavalo|Cuicocha|Plaza de los Ponchos|Cotopaxi|José Ribas|
Quilotoa|Catedral de la Inmaculada|Museo Pumapungo|Palacio Municipal|Catedral Vieja|El Sagrario|
Museo Remigio Crespo Toral|Cajas|Paredones|Ingapirca|Pilaloma|Cara del Inca|Baños|Pailón del Diablo|
Casa del Árbol|Mindo|Chimborazo|Galápagos|Tortuga|Santa Cruz|León Dormido|San Cristóbal|
Puerto Ayora|Boquía|Quindío|Garavito|Comuneros|Miguel|Los Nevados|Carrera|Montaña|Ramón|Luis|
López|Ramírez|Díaz|Montoya|Suárez|Martín|Guillermo|Buritaca|páramo|Cotacachi|Tungurahua|Huayna Cápac|
Shalalá|Enrique|González|Diego|Rodríguez|José|República|Manuel|Gregorio|CIESPAL
""".replace("\n", "")
NAMES = re.compile(r"\b(" + "|".join(sorted(SPANISH.split("|"), key=len, reverse=True)) + r")\b")


def spoken_year(match):
    # Read historical dates in pairs ("fifteen thirty-eight"). Elevations in
    # these scripts use a thousands separator, so 2,600 remains a quantity.
    century, year = match.groups()
    if century == "20" and year.startswith("0"):
        return match[0]
    if year == "00":
        return century + " hundred"
    if year.startswith("0"):
        return century + " oh " + year[1]
    return century + " " + year


def phonemes(tokenizer, text, lang):
    text = re.sub(r"\b(1[5-9]|20)(\d\d)(?=s?\b)", spoken_year, text)
    parts = NAMES.split(text.replace("&", "and"))
    result = []
    for i, part in enumerate(parts):
        if i % 2:
            sounds = tokenizer.phonemize(part.replace("TelefériQo", "Teleférico"), "es-419")
            # Approximate Spanish consonants with those used by the English voice.
            result.append(sounds.replace("jj", "j").translate(str.maketrans("ɣβxrɾ", "ɡbhɹɹ")))
        elif part.strip():
            if i and part.startswith("'s"):
                result[-1] += "ɪz" if parts[i - 1].endswith(("s", "z")) else "z"
                part = part[2:]
            if part.strip():
                result.append(tokenizer.phonemize(part, lang).replace("ˈandiən", "ændˈiːən"))
    return re.sub(r" +([.,!?;:])", r"\1", " ".join(result))


def render(item, speed, path):
    chunks, starts, cues = [], [], []

    def pause(seconds):
        chunks.append(np.zeros(round(RATE * seconds), dtype=np.float32))

    def speak(text):
        sounds = phonemes(model.tokenizer, text, language)
        pcm, rate = model.create(sounds, voice=voice, speed=speed, is_phonemes=True)
        assert rate == RATE and len(pcm) and np.isfinite(pcm).all(), text
        chunks.append(pcm)

    # Chapter headings are navigation. The voice goes straight into the story.
    # Blank lines give the listener time to look up and mark transcript cues.
    for chapter in item["chapters"]:
        paragraphs = []
        for paragraph in chapter["s"].split("\n\n"):
            paragraphs.append(round(sum(map(len, chunks)) / RATE, 3))
            pause(0.12)
            group = ""
            for sentence in re.split(r"(?<=[.!?])\s+", paragraph):
                if group and len(group) + len(sentence) > 250:
                    speak(group)
                    pause(0.28)
                    group = ""
                group = (group + " " + sentence).strip()
            speak(group)
            pause(0.43)
        pause(0.5)
        starts.append(paragraphs[0])
        cues.append(paragraphs)

    audio = np.concatenate(chunks).astype("<f4")
    subprocess.run([
        imageio_ffmpeg.get_ffmpeg_exe(), "-loglevel", "error", "-y",
        "-f", "f32le", "-ar", str(RATE), "-ac", "1", "-i", "pipe:0",
        "-af", "loudnorm=I=-17:TP=-2:LRA=9", "-ar", str(RATE), "-ac", "1",
        "-c:a", "libmp3lame", "-b:a", "64k", str(path),
    ], input=audio.tobytes(), check=True)
    return dict(starts=starts, cues=cues, duration=round(len(audio) / RATE, 3),
                version=hashlib.sha256(path.read_bytes()).hexdigest()[:12])


def init_worker(models, narrator):
    global model, voice, language
    opts = rt.SessionOptions()
    opts.intra_op_num_threads = 3
    opts.add_session_config_entry("session.intra_op.allow_spinning", "0")
    session = rt.InferenceSession(str(models / "kokoro-v1.0.onnx"), opts,
                                  providers=["CPUExecutionProvider"])
    voices = models / "voices-v1.0.bin"
    model = Kokoro.from_session(session, str(voices))
    language = "en-gb" if narrator.startswith("b") else "en-us"
    if narrator == "Rowan":
        with np.load(voices) as library:
            voice = sum(library[name] * weight for name, weight in ROWAN.items())
    else:
        voice = narrator


def guides():
    return json.loads(subprocess.check_output(["node", "scripts/audio-catalog.mjs"], cwd=ROOT))


def generate(item, speed, cache, key):
    # Keep completed work outside the site so interrupted runs can resume.
    path = cache / (key + ".mp3")
    result = render(item, speed, path)
    meta = cache / (key + ".json")
    meta.with_suffix(".tmp").write_text(json.dumps(result))
    meta.with_suffix(".tmp").replace(meta)
    return result


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("models", type=Path)
    parser.add_argument("--voice", default="Rowan")
    parser.add_argument("--speed", type=float, default=1.05)
    parser.add_argument("--jobs", type=int, default=6)
    parser.add_argument("--only", nargs="+", help="Update selected keys, e.g. places/bogota sights/bogota/0")
    args = parser.parse_args()
    cache = args.models / "guide-cache"
    cache.mkdir(exist_ok=True)
    items = guides()
    if not items:
        raise ValueError("No audio guides found")
    manifest, keys, pending = {}, {}, {}
    catalogue = OUT / "recordings.js"
    if args.only:
        missing = set(args.only) - items.keys()
        if missing:
            parser.error(f"Unknown guides: {missing}")
        items = {name: items[name] for name in args.only}
        if catalogue.exists():
            manifest = json.loads(catalogue.read_text().split("const GUIDE_AUDIO = ")[1].strip().rstrip(";"))
    with ProcessPoolExecutor(args.jobs, initializer=init_worker, initargs=(args.models, args.voice)) as pool:
        for name, item in items.items():
            settings = ROWAN if args.voice == "Rowan" else args.voice
            source = json.dumps([2, item, settings, args.speed, SPANISH]).encode()
            key = keys[name] = hashlib.sha256(source).hexdigest()
            meta = cache / (key + ".json")
            mp3 = cache / (key + ".mp3")
            if meta.exists() and mp3.exists():
                result = json.loads(meta.read_text())
                if hashlib.sha256(mp3.read_bytes()).hexdigest()[:12] == result["version"]:
                    manifest[name] = result
                    continue
            pending[pool.submit(generate, item, args.speed, cache, key)] = name
        for future in as_completed(pending):
            name = pending[future]
            manifest[name] = future.result()
            print(name, manifest[name]["duration"], flush=True)

    for name, item in items.items():
        # Include the title in the source check. A reordered sight can
        # otherwise inherit a valid file recorded for a different landmark.
        script = [item["name"], [[c["t"], c["s"]] for c in item["chapters"]]]
        text = json.dumps(script, ensure_ascii=False, separators=(",", ":"))
        manifest[name]["voice"] = args.voice.split("_", 1)[-1].title()
        manifest[name]["script"] = hashlib.sha256(text.encode()).hexdigest()[:12]
        path = OUT / (name + ".mp3")
        path.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(cache / (keys[name] + ".mp3"), path)
    catalogue.write_text(
        "// Generated by scripts/generate-audio.py. Times in seconds.\n"
        "const GUIDE_AUDIO = " + json.dumps(manifest, sort_keys=True, separators=(",", ":")) + ";\n")


if __name__ == "__main__":
    main()
