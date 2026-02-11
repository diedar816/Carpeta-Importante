import pandas as pd

# Ruta del archivo original y salida
input_file = r'C:\Organizar Tabla SPOA\Tabla Completa Spoa porpor.xlsx'
output_file = r'C:\Organizar Tabla SPOA\Tabla_Organizada_Spoa.xlsx'

print("📥 Leyendo el archivo, esto puede tardar unos minutos...")

# Leer el archivo como CSV (aunque tenga extensión .xlsx)
df = pd.read_csv(input_file, sep=",", encoding='latin1', low_memory=False)

# ✅ Corregir caracteres especiales (acentos y ñ)
df = df.applymap(lambda x: x.encode('latin1').decode('utf-8') if isinstance(x, str) else x)

print("💾 Guardando el archivo organizado en formato Excel...")
df.to_excel(output_file, index=False)

print(f"✅ Proceso completado. Archivo generado en: {output_file}")
