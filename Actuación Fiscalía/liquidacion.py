import pandas as pd
import math
import os

# --------------------
# 1. Datos base
# --------------------
sueldo_A = 4385052
sueldo_B = 1752442
salario_combinado = sueldo_A + sueldo_B

# --------------------
# 2. Funciones de redondeo
# --------------------
def round_up_to_100(x):
    return int(math.ceil(x / 100.0)) * 100

def round_down_to_100(x):
    return int(math.floor(x / 100.0)) * 100

# --------------------
# 3. Prestaciones sociales (sueldo A)
# --------------------
cesantias_A = sueldo_A / 12
prima_navidad_A = (30 / 360) * sueldo_A
intereses_cesantias_A = 0.12 * cesantias_A
vacaciones_A = (15 / 360) * sueldo_A
total_prestaciones_A = cesantias_A + prima_navidad_A + intereses_cesantias_A + vacaciones_A

# --------------------
# 4. Prestaciones hipotéticas (sueldo B)
# --------------------
cesantias_B = sueldo_B / 12
prima_navidad_B = (30 / 360) * sueldo_B
intereses_cesantias_B = 0.12 * cesantias_B
vacaciones_B = (15 / 360) * sueldo_B
total_prestaciones_B = cesantias_B + prima_navidad_B + intereses_cesantias_B + vacaciones_B

# --------------------
# 5. Aportes seguridad social
# --------------------
salud_trabajador = round_up_to_100(0.04 * salario_combinado)
salud_empleador = round_down_to_100(0.085 * salario_combinado)

pension_trabajador = round_up_to_100(0.04 * salario_combinado)
pension_empleador = round_down_to_100(0.12 * salario_combinado)

# Fondo solidaridad pensional si sueldo A > 4 SMMLV (2950868)
fondo_solidaridad = 0
if sueldo_A > 2950868:
    fondo_solidaridad = round_up_to_100(0.01 * salario_combinado)

# --------------------
# 6. Totales
# --------------------
descuentos_trabajador = salud_trabajador + pension_trabajador + fondo_solidaridad
aportes_empleador = salud_empleador + pension_empleador

salario_neto = salario_combinado - descuentos_trabajador
costo_total_empleador = salario_combinado + total_prestaciones_A + aportes_empleador

# --------------------
# 7. Crear DataFrame Transpuesto
# --------------------
data_transposed = {
    "Periodo": "Noviembre de 2019",
    "Salario Sueldo A": sueldo_A,
    "Salario Sueldo B": sueldo_B,
    "Salario combinado": salario_combinado,
    "Cesantías Sueldo A": round(cesantias_A),
    "Prima Navidad Sueldo A": round(prima_navidad_A),
    "Intereses Cesantías Sueldo A": round(intereses_cesantias_A),
    "Vacaciones Sueldo A": round(vacaciones_A),
    "Total prestaciones reales (A)": round(total_prestaciones_A),
    "Cesantías Sueldo B (hipotético)": round(cesantias_B),
    "Prima Navidad Sueldo B (hipotético)": round(prima_navidad_B),
    "Intereses Cesantías Sueldo B (hipotético)": round(intereses_cesantias_B),
    "Vacaciones Sueldo B (hipotético)": round(vacaciones_B),
    "Total prestaciones hipotéticas (B)": round(total_prestaciones_B),
    "Salud Trabajador (4%)": salud_trabajador,
    "Pensión Trabajador (4%)": pension_trabajador,
    "Fondo Solidaridad Pensional (1%)": fondo_solidaridad,
    "Total descuentos trabajador": descuentos_trabajador,
    "Salud Empleador (8.5%)": salud_empleador,
    "Pensión Empleador (12%)": pension_empleador,
    "Total aportes empleador": aportes_empleador,
    "Salario Neto recibido": salario_neto,
    "Costo total para el empleador": round(costo_total_empleador)
}

df = pd.DataFrame([data_transposed])

# --------------------
# 8. Guardar en Excel en la misma carpeta
# --------------------
# Ruta base del proyecto
ruta_base = r"C:\Actuación Fiscalía"

# Nombre del archivo Excel
nombre_archivo = "liquidacion_transpuesta_agosto_2017.xlsx"

# Ruta completa
ruta_completa = os.path.join(ruta_base, nombre_archivo)

# Guardar archivo
df.to_excel(ruta_completa, index=False)

print(f"✅ Archivo Excel generado exitosamente en:\n{ruta_completa}")
