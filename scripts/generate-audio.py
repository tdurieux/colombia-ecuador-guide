"""Generate the English destination, sight and activity guides locally, without a runtime TTS service.

Download kokoro-v1.0.onnx and voices-v1.0.bin from
https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0
outside the repository. With Node and Python 3.12 installed, run
  uv run --script scripts/generate-audio.py /path/to/models
"""
# /// script
# requires-python = ">=3.12,<3.13"
# dependencies = ["kokoro-onnx==0.6.1", "imageio-ffmpeg==0.8.2", "numpy==2.5.5", "onnxruntime==1.32.0", "onnx==1.24.0", "rapidfuzz==4.0.1"]
# ///
import argparse
from concurrent.futures import ProcessPoolExecutor, as_completed
from functools import lru_cache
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
from rapidfuzz.distance import Levenshtein

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "audio"
RATE = 24000
AUDIOBOOK_SPEED = 0.85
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
Shalalá|Enrique|González|Diego|Rodríguez|José|República|Manuel|Gregorio|CIESPAL|
La Victoria|Balaguera|El Dorado|Rincón del Mar|San Onofre|Múcura|San Bernardo|Dos Aguas|Mundo Verde|Ánderson Tuirán Blanco|
Palomino|San Salvador|Universidad del Norte|Kankuamo|Wiwa|Casa de la Cultura|Cali|La Ermita|Puente Ortiz|Avenida Colombia|
Barrio Obrero|Plaza Jairo Varela|Varela|Grupo Niche|Fredy Pantoja|La Guajira|Riohacha|Manaure|Wayuu|Cabo de la Vela|
ranchería|Alberto Saldarriaga|enramada|chinchorro|
Bucaramanga|Parque García Rovira|San Laureano|Parque Santander|Plaza de Belén|Carrera Novena|La Rosita|El Loro|
Latacunga|Parque Vicente León|José María Pereira|Colegio Vicente León|Vicente León|Miraflores|Mudéjar|
Tababela|Yaruquí|Cayambe|Oyambaro|Caraburo|Parque Bicentenario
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


def phonemes(tokenizer, text, lang, *, audiobook=False):
    text = re.sub(r"\b(1[5-9]|20)(\d\d)(?=s?\b)", spoken_year, text)
    if audiobook:
        # Keep names in the same utterance and language as the surrounding prose.
        return tokenizer.phonemize(text.replace("&", "and").replace("’", "'"), lang)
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


def timing_model(models):
    """Expose the frame counts already used to produce the audio in Kokoro v1."""
    import onnx
    source = models / "kokoro-v1.0.onnx"
    target = models / "guide-cache" / "kokoro-v1.0-timed.onnx"
    if target.exists() and target.stat().st_mtime_ns >= source.stat().st_mtime_ns:
        return target
    result = onnx.load(source)
    graph = result.graph
    if any(output.name == "duration" for output in graph.output):
        return source
    frames = next(node.input[0] for node in graph.node if node.name == "/encoder/CumSum")
    graph.node.append(onnx.helper.make_node("Identity", [frames], ["duration"]))
    graph.output.append(onnx.helper.make_tensor_value_info("duration", onnx.TensorProto.INT64, ["length"]))
    onnx.save(result, target.with_suffix(".tmp"))
    target.with_suffix(".tmp").replace(target)
    return target


@lru_cache(maxsize=8192)
def word_sounds(word):
    # In isolation the tokenizer reads the letter A instead of the article.
    if word.lower() == "a":
        return "ɐ"
    return phonemes(model.tokenizer, word, language, audiobook=audiobook)


def word_starts(text, spoken, offset):
    # eSpeak can join adjacent words ("of the") or expand one ("1884").
    # Align the words to the actual utterance, retaining its pronunciation,
    # pauses and timing. Keep word separators as alignment anchors.
    ignore = "ˌˈ"
    reference, boundaries = [], []
    for word in text.split():
        if reference:
            reference.append(" ")
        boundaries.append(len(reference))
        reference.extend([c for c in word_sounds(word) if c not in ignore] or [" "])
    sounds = [s for s in spoken if s.phoneme not in ignore]
    actual = "".join(s.phoneme for s in sounds)
    ops = iter(Levenshtein.opcodes("".join(reference), actual))
    op = next(ops)
    indices = []
    for start in boundaries:
        while start >= op.src_end:
            op = next(ops)
        i = op.dest_start + min(start - op.src_start, op.dest_end - op.dest_start)
        if i < len(sounds) and sounds[i].phoneme == " ":
            i += 1
        indices.append(min(i, len(sounds) - 1))
    # A reduced article can be the final vowel of the preceding sound
    # group ("of a" becomes əvə). Keep it separate from the next noun.
    for j in range(len(indices) - 2, -1, -1):
        if indices[j] == indices[j+1]:
            i = indices[j] - 1
            while i > 0 and sounds[i].phoneme == " ":
                i -= 1
            if i > (indices[j-1] if j else -1):
                indices[j] = i
    return [round((offset + sounds[i].start) * 1000) for i in indices]


def reading_groups(paragraph):
    """Keep connected sentences together, balancing long passages at sentence ends."""
    sentences = re.split(r"(?<=[.!?])\s+", paragraph.strip())
    has_question = any(sentence.endswith("?") for sentence in sentences)
    if len(sentences) == 1 or (len(paragraph) <= 360 and not has_question):
        yield paragraph.strip()
        return
    # Avoid orphaning a short final sentence after a long block. A question
    # gets its own intonation and time for the listener to look around.
    if has_question:
        pending = []
        for sentence in sentences:
            if sentence.endswith("?"):
                if pending:
                    yield from reading_groups(" ".join(pending))
                    pending.clear()
                yield sentence
            else:
                pending.append(sentence)
        if pending:
            yield from reading_groups(" ".join(pending))
        return
    split = min(range(1, len(sentences)),
                key=lambda i: abs(2 * len(" ".join(sentences[:i])) - len(paragraph)))
    yield from reading_groups(" ".join(sentences[:split]))
    yield from reading_groups(" ".join(sentences[split:]))


def render(item, speed, path):
    chunks, starts, cues, words = [], [], [], []

    def pause(seconds):
        chunks.append(np.zeros(round(RATE * seconds), dtype=np.float32))

    def speak(text, rate):
        sounds = phonemes(model.tokenizer, text, language, audiobook=audiobook)
        # Use the pinned library's batch path. create_timed inserts extra
        # pauses inside batches when duration is exposed, shifting old cues.
        style, _, batches = model._prepare(sounds, voice, rate, language, True, .25, .1)
        pcm, spoken = model._create_batches(batches, style, rate, True)
        assert len(pcm) and np.isfinite(pcm).all() and spoken, text
        words[-1][-1].extend(word_starts(text, spoken, sum(map(len, chunks)) / RATE))
        chunks.append(pcm)

    # Chapter headings are navigation. The voice goes straight into the story.
    # Blank lines give the listener time to look up and mark transcript cues.
    for chapter in item["chapters"]:
        paragraphs = []
        words.append([])
        for paragraph in chapter["s"].split("\n\n"):
            words[-1].append([])
            paragraphs.append(round(sum(map(len, chunks)) / RATE, 3))
            pause(0.12)
            if audiobook:
                groups = list(reading_groups(paragraph))
                for i, text in enumerate(groups):
                    question = text.endswith("?")
                    speak(text, max(.5, speed * .96) if question else speed)
                    gap = .42 if i == len(groups) - 1 else .27
                    pause(.65 if question else gap)
                continue
            group = ""
            for sentence in re.split(r"(?<=[.!?])\s+", paragraph):
                if group and len(group) + len(sentence) > 250:
                    speak(group, speed)
                    pause(0.28)
                    group = ""
                group = (group + " " + sentence).strip()
            speak(group, speed)
            pause(0.43)
        pause(0.5)
        starts.append(paragraphs[0])
        cues.append(paragraphs)

    result = dict(starts=starts, cues=cues, duration=round(sum(map(len, chunks)) / RATE, 3), words=words)
    if path is None:
        return result
    audio = np.concatenate(chunks).astype("<f4")
    subprocess.run([
        imageio_ffmpeg.get_ffmpeg_exe(), "-loglevel", "error", "-y",
        "-f", "f32le", "-ar", str(RATE), "-ac", "1", "-i", "pipe:0",
        "-af", "loudnorm=I=-17:TP=-2:LRA=9", "-ar", str(RATE), "-ac", "1",
        "-c:a", "libmp3lame", "-b:a", "96k" if audiobook else "64k", str(path),
    ], input=audio.tobytes(), check=True)
    return dict(result, version=hashlib.sha256(path.read_bytes()).hexdigest()[:12])


def init_worker(models, narrator, timed_path, use_audiobook=False):
    global model, voice, language, audiobook
    audiobook = use_audiobook
    word_sounds.cache_clear()
    opts = rt.SessionOptions()
    opts.intra_op_num_threads = 3
    opts.add_session_config_entry("session.intra_op.allow_spinning", "0")
    session = rt.InferenceSession(str(timed_path), opts,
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


def script_hash(item):
    # Include the title so a reordered sight cannot inherit the wrong recording.
    script = [item["name"], [[c["t"], c["s"]] for c in item["chapters"]]]
    text = json.dumps(script, ensure_ascii=False, separators=(",", ":"))
    return hashlib.sha256(text.encode()).hexdigest()[:12]


def word_deltas(chapters):
    """Keep the original millisecond precision, with a fresh clock per paragraph."""
    return [[[ms - (row[i-1] if i else 0) for i, ms in enumerate(row)]
             for row in chapter] for chapter in chapters]


def save_words(name, track, words):
    path = OUT / (name + ".words.json")
    data = dict(script=track["script"], version=track["version"], startsMs=words)
    path.with_suffix(".tmp").write_text(json.dumps(data, separators=(",", ":")) + "\n")
    path.with_suffix(".tmp").replace(path)
    track["wordTimes"] = word_deltas(words)


def backfill(pool, items, manifest, speed, voice_name):
    # Re-run the same synthesis without encoding or replacing the published
    # audio. Anchor each paragraph independently to the existing recording.
    for name, item in items.items():
        track = manifest[name]
        if track["voice"] != voice_name:
            raise ValueError(f"{name}: expected {track['voice']} as the narrator")
        mp3 = OUT / (name + ".mp3")
        if track["script"] != script_hash(item) or track["version"] != hashlib.sha256(mp3.read_bytes()).hexdigest()[:12]:
            raise ValueError(f"{name}: script or audio changed, regenerate the recording")
        futures = [pool.submit(render, {"chapters": [ch]}, speed, None) for ch in item["chapters"]]
        words = []
        ends = track["starts"][1:] + [track["duration"]]
        for i, future in enumerate(futures):
            part = future.result()
            old = track["cues"][i] + [ends[i]]
            new = part["cues"][0] + [part["duration"]]
            chapter = []
            for j, row in enumerate(part["words"][0]):
                t, end = old[j:j+2]
                start, stop = new[j:j+2]
                # Leading and trailing silence can vary by several 512-sample
                # trim hops between renders. Keep each word within its original
                # paragraph, rejecting larger changes in narration speed.
                delta = abs((stop - start) - (end - t))
                if delta > min(.30, .025 * (end - t)):
                    raise ValueError(f"{name} chapter {i+1}, paragraph {j+1}: timing mismatch, check voice and speed")
                scale = (end - t) / (stop - start) if delta > .003 else 1
                chapter.append([round(1000 * t + (ms - 1000 * start) * scale) for ms in row])
            words.append(chapter)
        save_words(name, track, words)
        save_catalogue(manifest)
        print(name, "word timings", flush=True)


def save_catalogue(manifest):
    catalogue = OUT / "recordings.js"
    temp = catalogue.with_suffix(".tmp")
    temp.write_text(
        "// Generated by scripts/generate-audio.py. Times in seconds.\n"
        "const GUIDE_AUDIO = " + json.dumps(manifest, sort_keys=True, separators=(",", ":")) + ";\n")
    temp.replace(catalogue)


def main():
    global OUT
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("models", type=Path)
    parser.add_argument("--voice", default="Rowan")
    parser.add_argument("--speed", type=float, help=f"Native synthesis rate (default 1.05, audiobook {AUDIOBOOK_SPEED})")
    parser.add_argument("--audiobook", action="store_true", help="Read connected prose with one English voice, longer question pauses and 96 kbps audio")
    parser.add_argument("--output-dir", type=Path, help="Write a separate audio catalogue without modifying the site")
    parser.add_argument("--jobs", type=int, default=6)
    parser.add_argument("--timings-only", action="store_true", help="Add word timestamps to existing recordings without replacing MP3s")
    selection = parser.add_mutually_exclusive_group()
    selection.add_argument("--only", nargs="+", help="Update selected keys, e.g. places/bogota sights/bogota/0")
    selection.add_argument("--field-notes", action="store_true", help="Regenerate just the short Rowan field notes")
    args = parser.parse_args()
    if args.speed is None:
        args.speed = AUDIOBOOK_SPEED if args.audiobook else 1.05
    if not .5 <= args.speed <= 2:
        parser.error("--speed must be between 0.5 and 2")
    if args.output_dir:
        if args.field_notes:
            parser.error("--output-dir applies to guide recordings")
        OUT = args.output_dir.resolve()
        OUT.mkdir(exist_ok=True, parents=True)
    cache = args.models / "guide-cache"
    cache.mkdir(exist_ok=True)
    if args.timings_only and args.field_notes:
        parser.error("--timings-only applies to guides")
    if args.field_notes:
        if args.voice != "Rowan":
            parser.error("Field notes are credited to Rowan")
        notes = (ROOT / "field/notes.js").read_text().split("const FIELD_NOTES = ", 1)[1]
        init_worker(args.models, args.voice, timing_model(args.models), args.audiobook)
        for note in json.loads(notes.strip().removesuffix(";")):
            path = ROOT / "field" / (note["key"] + ".mp3")
            render({"chapters": [{"s": note["text"]}]}, args.speed, path)
            print(path)
        return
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
    if args.timings_only or (args.only and catalogue.exists()):
        manifest = json.loads(catalogue.read_text().split("const GUIDE_AUDIO = ")[1].strip().rstrip(";"))
    voice_name = args.voice.split("_", 1)[-1].title()
    initargs = (args.models, args.voice, timing_model(args.models), args.audiobook)
    with ProcessPoolExecutor(args.jobs, initializer=init_worker, initargs=initargs) as pool:
        if args.timings_only:
            return backfill(pool, items, manifest, args.speed, voice_name)
        settings = ROWAN if args.voice == "Rowan" else args.voice
        recipe = "audiobook-v1" if args.audiobook else SPANISH
        # Start longer guides first to keep the pool busy near the end of a run.
        for name in sorted(items, key=lambda k: sum(len(ch["s"]) for ch in items[k]["chapters"]), reverse=True):
            item = items[name]
            source = json.dumps([2, item, settings, args.speed, recipe]).encode()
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
        manifest[name]["voice"] = voice_name
        manifest[name]["script"] = script_hash(item)
        path = OUT / (name + ".mp3")
        path.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(cache / (keys[name] + ".mp3"), path)
        if words := manifest[name].pop("words", None):
            save_words(name, manifest[name], words)
        else:
            # Old cache entries may predate word timing. Only retain a
            # separately generated timing file for the exact same recording.
            sidecar = path.with_suffix(".words.json")
            if sidecar.exists():
                saved = json.loads(sidecar.read_text())
                if any(saved[k] != manifest[name][k] for k in ("script", "version")):
                    sidecar.unlink()
                else:
                    manifest[name]["wordTimes"] = word_deltas(saved["startsMs"])
    save_catalogue(manifest)


if __name__ == "__main__":
    main()
