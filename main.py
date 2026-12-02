from microdot import Microdot, send_file
from machine import Pin
import time 
import ntptime

# Actualizamos el reloj interno en un servidor ntp
time_set = False
while not time_set:
    try:
        ntptime.settime()
        time_set = True
    except:
        time_set = False
        time.sleep(1)
print("Actualización del tiempo exitosa")

def tiempo_actual():
    return time.localtime(time.time() - (3 * 3600))

print(tiempo_actual())


pir = Pin(14,Pin.OUT)
buzz = Pin(26,Pin.OUT)

app=Microdot()

infinito = 0

@app.route("/")
async def index(request):
    return send_file("index.html")

@app.route("/style.css")
async def css(request):
    return send_file("style.css")

@app.route("/script.js")
async def css(request):
    return send_file("script.js")

@app.route("/input")
async def input_state(request):
    estado = "1" if pir.value() == 0 else "0"
    if estado == 1 :
        infinito += 1
    else:   # sirve para que solo lo aga una vez
        infinito = 0

    if infinito == "1":
        buzz.value(1)
    elif infinito == 0:
        buzz.value(0)
    return estado, 200, {"Content-Type": "text/plain", "Cache-Control": 'no-store'}

app.run(port=80)
