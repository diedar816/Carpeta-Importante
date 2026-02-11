import pandas as pd

# Rutas
input_file = r'C:\Organizar Tabla SPOA\Tabla Completa Spoa porpor.xlsx'
output_file = r'C:\Organizar Tabla SPOA\Tabla_Organizada_Spoa.csv'

chunk_size = 100000  # Ajusta según tu memoria

print("📥 Procesando el archivo en chunks y escribiendo directamente en CSV...")

# Abrir archivo CSV para escritura
with open(output_file, 'w', encoding='utf-8', newline='') as f_out:
    first_chunk = True
    for chunk in pd.read_csv(input_file, sep=",", encoding='latin1', low_memory=False, chunksize=chunk_size, quotechar='"'):
        # ✅ Corregir caracteres especiales
        for col in chunk.columns:
            chunk[col] = chunk[col].map(lambda x: x.encode('latin1').decode('utf-8') if isinstance(x, str) else x)

        # ✅ Escribir con separador de coma y comillas para campos
        chunk.to_csv(f_out, index=False, header=first_chunk, sep=",", quoting=1)  # quoting=1 = csv.QUOTE_ALL
        first_chunk = False

        print(f"✔ Chunk procesado y escrito: {len(chunk)} filas")

print(f"✅ Proceso completado. Archivo CSV generado en: {output_file}")


