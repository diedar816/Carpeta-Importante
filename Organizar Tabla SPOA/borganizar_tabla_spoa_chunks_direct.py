import pandas as pd
from openpyxl import Workbook

# Rutas de entrada y salida
input_file = r'C:\Organizar Tabla SPOA\Tabla Completa Spoa porpor.xlsx'
output_file = r'C:\Organizar Tabla SPOA\Tabla_Organizada_Spoa.xlsx'

# Tamaño del chunk
chunk_size = 100000  # Ajusta según tu memoria

print("📥 Procesando el archivo en chunks y escribiendo directamente en Excel...")

# Crear libro y hoja en Excel
wb = Workbook()
ws = wb.active
ws.title = "Datos"

# Leer el archivo por chunks
first_chunk = True
for chunk in pd.read_csv(input_file, sep=",", encoding='latin1', low_memory=False, chunksize=chunk_size):
    # ✅ Corregir caracteres especiales
    chunk = chunk.applymap(lambda x: x.encode('latin1').decode('utf-8') if isinstance(x, str) else x)

    # Escribir encabezados solo en el primer chunk
    if first_chunk:
        ws.append(list(chunk.columns))
        first_chunk = False

    # Escribir filas del chunk
    for row in chunk.itertuples(index=False, name=None):
        ws.append(row)

    print(f"✔ Chunk procesado y escrito: {len(chunk)} filas")

# Guardar el archivo Excel
wb.save(output_file)
print(f"✅ Proceso completado. Archivo generado en: {output_file}")