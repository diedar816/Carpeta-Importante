import pandas as pd

# Ruta del archivo original y salida
input_file = r'C:\Organizar Tabla SPOA\Tabla_Organizada_Spoa.xlsx'
output_file = r'C:\Organizar Tabla SPOA\Tabla_Organizada_Spoa.csv'

print("📥 Leyendo el archivo XLS...")
df = pd.read_excel(input_file)

print("💾 Guardando como CSV...")
df.to_csv(output_file, index=False, encoding='utf-8')

print(f"✅ Conversión completada. Archivo CSV generado en: {output_file}")