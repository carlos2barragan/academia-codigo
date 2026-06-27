# Lanzador de Forja: ejecuta un programa (Python o Java del estudiante) dentro de un AppContainer de Windows.
# Es la barrera del SISTEMA OPERATIVO, por debajo de la jaula de Python (jaula_python.py):
#  - AppContainer sin ninguna capacidad: Windows le niega la red (internet y también localhost) y todos los
#    archivos y claves del registro que no den permiso expreso a las apps encerradas.
#  - Solo la carpeta del ejercicio recibe permiso (para este contenedor); las instalaciones de Python y del JDK,
#    solo lectura para "ALL APPLICATION PACKAGES" (lo prepara scripts/preparar-jaula.js).
#  - Un Job Object: memoria máxima, un solo proceso (no puede lanzar otros) y, si el lanzador muere, el hijo muere.
# Si algo falla al preparar todo esto, el programa NO se ejecuta (sale con código 97 y lo explica en stderr).
#
# Uso: python -I lanzador_contenedor.py <carpeta> <MB> <segundos> -- <programa> [argumentos...]
# La entrada, la salida y los errores del hijo son los del lanzador. Sale con el código de salida del hijo.
import ctypes
import os
import subprocess
import sys
from ctypes import wintypes as w

NOMBRE = 'Forja.Ejercicios'
FALLO_JAULA = 97
TIEMPO_AGOTADO = 124


def fallar(que):
    sys.stderr.write(f'@@FORJA_JAULA@@ No se pudo preparar el aislamiento de Windows ({que}).\n')
    sys.stderr.flush()
    sys.exit(FALLO_JAULA)


k32 = ctypes.WinDLL('kernel32', use_last_error=True)
adv = ctypes.WinDLL('advapi32', use_last_error=True)
env = ctypes.WinDLL('userenv', use_last_error=True)
H = w.HANDLE


class SECURITY_CAPABILITIES(ctypes.Structure):
    _fields_ = [('AppContainerSid', ctypes.c_void_p), ('Capabilities', ctypes.c_void_p),
                ('CapabilityCount', w.DWORD), ('Reserved', w.DWORD)]


class STARTUPINFOW(ctypes.Structure):
    _fields_ = [('cb', w.DWORD), ('lpReserved', w.LPWSTR), ('lpDesktop', w.LPWSTR), ('lpTitle', w.LPWSTR),
                ('dwX', w.DWORD), ('dwY', w.DWORD), ('dwXSize', w.DWORD), ('dwYSize', w.DWORD),
                ('dwXCountChars', w.DWORD), ('dwYCountChars', w.DWORD), ('dwFillAttribute', w.DWORD),
                ('dwFlags', w.DWORD), ('wShowWindow', w.WORD), ('cbReserved2', w.WORD), ('lpReserved2', ctypes.c_void_p),
                ('hStdInput', H), ('hStdOutput', H), ('hStdError', H)]


class STARTUPINFOEXW(ctypes.Structure):
    _fields_ = [('StartupInfo', STARTUPINFOW), ('lpAttributeList', ctypes.c_void_p)]


class PROCESS_INFORMATION(ctypes.Structure):
    _fields_ = [('hProcess', H), ('hThread', H), ('dwProcessId', w.DWORD), ('dwThreadId', w.DWORD)]


class BASIC(ctypes.Structure):
    _fields_ = [('a', ctypes.c_int64), ('b', ctypes.c_int64), ('LimitFlags', w.DWORD), ('c', ctypes.c_size_t),
                ('d', ctypes.c_size_t), ('ActiveProcessLimit', w.DWORD), ('e', ctypes.c_size_t), ('f', w.DWORD), ('g', w.DWORD)]


class EXT(ctypes.Structure):
    _fields_ = [('Basic', BASIC), ('Io', ctypes.c_ulonglong * 6), ('ProcessMemoryLimit', ctypes.c_size_t),
                ('h', ctypes.c_size_t), ('i', ctypes.c_size_t), ('j', ctypes.c_size_t)]


env.CreateAppContainerProfile.restype = ctypes.c_long
env.CreateAppContainerProfile.argtypes = [w.LPCWSTR, w.LPCWSTR, w.LPCWSTR, ctypes.c_void_p, w.DWORD, ctypes.POINTER(ctypes.c_void_p)]
env.DeriveAppContainerSidFromAppContainerName.restype = ctypes.c_long
env.DeriveAppContainerSidFromAppContainerName.argtypes = [w.LPCWSTR, ctypes.POINTER(ctypes.c_void_p)]
adv.ConvertSidToStringSidW.argtypes = [ctypes.c_void_p, ctypes.POINTER(w.LPWSTR)]
k32.InitializeProcThreadAttributeList.argtypes = [ctypes.c_void_p, w.DWORD, w.DWORD, ctypes.POINTER(ctypes.c_size_t)]
k32.UpdateProcThreadAttribute.argtypes = [ctypes.c_void_p, w.DWORD, ctypes.c_size_t, ctypes.c_void_p, ctypes.c_size_t, ctypes.c_void_p, ctypes.c_void_p]
k32.CreateProcessW.argtypes = [w.LPCWSTR, w.LPWSTR, ctypes.c_void_p, ctypes.c_void_p, w.BOOL, w.DWORD, ctypes.c_void_p, w.LPCWSTR,
                               ctypes.c_void_p, ctypes.POINTER(PROCESS_INFORMATION)]
k32.CreateJobObjectW.restype = H
k32.CreateJobObjectW.argtypes = [ctypes.c_void_p, w.LPCWSTR]
k32.SetInformationJobObject.argtypes = [H, ctypes.c_int, ctypes.c_void_p, w.DWORD]
k32.AssignProcessToJobObject.argtypes = [H, H]
k32.TerminateJobObject.argtypes = [H, w.UINT]
k32.ResumeThread.argtypes = [H]
k32.WaitForSingleObject.argtypes = [H, w.DWORD]
k32.GetExitCodeProcess.argtypes = [H, ctypes.POINTER(w.DWORD)]
k32.GetStdHandle.restype = H
k32.GetStdHandle.argtypes = [w.DWORD]
k32.SetHandleInformation.argtypes = [H, w.DWORD, w.DWORD]


def sid_del_contenedor():
    sid = ctypes.c_void_p()
    hr = env.CreateAppContainerProfile(NOMBRE, NOMBRE, 'Ejercicios de Forja, sin red ni archivos', None, 0, ctypes.byref(sid))
    if hr == ctypes.c_long(0x800700B7).value:  # ya existe: se deriva su SID del nombre
        hr = env.DeriveAppContainerSidFromAppContainerName(NOMBRE, ctypes.byref(sid))
    if hr != 0 or not sid:
        fallar(f'perfil del contenedor, 0x{hr & 0xFFFFFFFF:08X}')
    texto = w.LPWSTR()
    if not adv.ConvertSidToStringSidW(sid, ctypes.byref(texto)):
        fallar('SID del contenedor')
    return sid, texto.value


def dar_permiso(carpeta, sid_texto):
    # Control total SOLO para este contenedor y SOLO en la carpeta del ejercicio (y lo que hay dentro).
    r = subprocess.run(['icacls', carpeta, '/grant', f'*{sid_texto}:(OI)(CI)F', '/T', '/C', '/Q'],
                       stdin=subprocess.DEVNULL, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    if r.returncode != 0:
        fallar('permiso en la carpeta del ejercicio')


def crear_job(megas):
    job = k32.CreateJobObjectW(None, None)
    if not job:
        fallar('job')
    info = EXT()
    # memoria por proceso, nº de procesos activos, matar al cerrar, y nada de "escapar" del job
    info.Basic.LimitFlags = 0x100 | 0x8 | 0x2000
    info.Basic.ActiveProcessLimit = 1
    info.ProcessMemoryLimit = megas * 1024 * 1024
    if not k32.SetInformationJobObject(job, 9, ctypes.byref(info), ctypes.sizeof(info)):
        fallar('límites del job')
    return job


def main():
    try:
        sep = sys.argv.index('--')
        carpeta, megas, segundos = sys.argv[1], int(sys.argv[2]), float(sys.argv[3])
        orden = sys.argv[sep + 1:]
    except (ValueError, IndexError):
        fallar('argumentos')
    if not orden or not os.path.isdir(carpeta):
        fallar('argumentos')
    carpeta = os.path.abspath(carpeta)

    sid, sid_texto = sid_del_contenedor()
    dar_permiso(carpeta, sid_texto)
    job = crear_job(megas)

    capacidades = SECURITY_CAPABILITIES(sid, None, 0, 0)  # ninguna capacidad: ni red, ni nada
    # Solo se heredan las tres asas estándar (lista explícita): ningún otro recurso del lanzador.
    asas = []
    for n in (-10, -11, -12):
        a = k32.GetStdHandle(n)
        if not a or a == H(-1).value:
            fallar('entrada o salida estándar')
        k32.SetHandleInformation(a, 1, 1)  # HANDLE_FLAG_INHERIT
        if a not in asas:
            asas.append(a)
    lista_asas = (H * len(asas))(*asas)

    tam = ctypes.c_size_t()
    k32.InitializeProcThreadAttributeList(None, 2, 0, ctypes.byref(tam))
    atributos = ctypes.create_string_buffer(tam.value)
    if not k32.InitializeProcThreadAttributeList(atributos, 2, 0, ctypes.byref(tam)):
        fallar('atributos')
    if not k32.UpdateProcThreadAttribute(atributos, 0, 0x00020009, ctypes.byref(capacidades), ctypes.sizeof(capacidades), None, None):
        fallar('capacidades')
    if not k32.UpdateProcThreadAttribute(atributos, 0, 0x00020002, lista_asas, ctypes.sizeof(lista_asas), None, None):
        fallar('lista de asas')

    si = STARTUPINFOEXW()
    si.StartupInfo.cb = ctypes.sizeof(STARTUPINFOEXW)
    si.StartupInfo.dwFlags = 0x100  # STARTF_USESTDHANDLES
    si.StartupInfo.hStdInput, si.StartupInfo.hStdOutput, si.StartupInfo.hStdError = (k32.GetStdHandle(n) for n in (-10, -11, -12))
    si.lpAttributeList = ctypes.cast(atributos, ctypes.c_void_p)

    pi = PROCESS_INFORMATION()
    linea = ctypes.create_unicode_buffer(subprocess.list2cmdline(orden))
    # EXTENDED_STARTUPINFO_PRESENT | CREATE_SUSPENDED | CREATE_NO_WINDOW | CREATE_UNICODE_ENVIRONMENT
    flags = 0x00080000 | 0x4 | 0x08000000 | 0x400
    if not k32.CreateProcessW(None, linea, None, None, True, flags, None, carpeta, ctypes.byref(si), ctypes.byref(pi)):
        fallar(f'crear el proceso, error {ctypes.get_last_error()}')
    # Dentro del job ANTES de que ejecute una sola instrucción.
    if not k32.AssignProcessToJobObject(job, pi.hProcess):
        k32.TerminateProcess(pi.hProcess, 1)
        fallar('asignar el job')
    k32.ResumeThread(pi.hThread)

    if k32.WaitForSingleObject(pi.hProcess, int(segundos * 1000)) != 0:
        k32.TerminateJobObject(job, TIEMPO_AGOTADO)
        k32.WaitForSingleObject(pi.hProcess, 5000)
        sys.exit(TIEMPO_AGOTADO)
    codigo = w.DWORD()
    k32.GetExitCodeProcess(pi.hProcess, ctypes.byref(codigo))
    sys.exit(codigo.value)


if __name__ == '__main__':
    if os.name != 'nt':
        fallar('solo funciona en Windows')
    main()
