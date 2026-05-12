# Jaula de Forja: se carga antes que el código del estudiante y lo encierra.
#  1. Windows: un Job Object (como mucho 512 MB y ningún proceso hijo) e integridad baja (el sistema
#     no le deja escribir fuera de la carpeta del ejercicio).
#  2. Un vigilante (audit hook) que no deja leer fuera de la carpeta del ejercicio ni de Python,
#     ni lanzar programas, ni usar la red, ni ctypes. Python no permite quitarlo una vez puesto.
# Si algo de esto falla, el código no se ejecuta: mejor un error que un ejercicio sin jaula.
import sys, os, json

def _preparar():
    import nt
    marca = sys.stdin.readline().strip()
    base = os.path.normcase(os.path.abspath(os.getcwd()))

    if os.name == 'nt':
        import ctypes
        from ctypes import wintypes as w
        k32 = ctypes.WinDLL('kernel32', use_last_error=True)
        adv = ctypes.WinDLL('advapi32', use_last_error=True)
        H = w.HANDLE
        k32.GetCurrentProcess.restype = H
        k32.CreateJobObjectW.restype = H
        k32.CreateJobObjectW.argtypes = [ctypes.c_void_p, w.LPCWSTR]
        k32.SetInformationJobObject.argtypes = [H, ctypes.c_int, ctypes.c_void_p, w.DWORD]
        k32.AssignProcessToJobObject.argtypes = [H, H]

        def comprobar(ok, que):
            if not ok:
                raise OSError(f'No se pudo preparar la jaula ({que}, error {ctypes.get_last_error()}).')

        class BASIC(ctypes.Structure):
            _fields_ = [('a', ctypes.c_int64), ('b', ctypes.c_int64), ('LimitFlags', w.DWORD), ('c', ctypes.c_size_t),
                        ('d', ctypes.c_size_t), ('ActiveProcessLimit', w.DWORD), ('e', ctypes.c_size_t), ('f', w.DWORD), ('g', w.DWORD)]
        class EXT(ctypes.Structure):
            _fields_ = [('Basic', BASIC), ('Io', ctypes.c_ulonglong * 6), ('ProcessMemoryLimit', ctypes.c_size_t),
                        ('h', ctypes.c_size_t), ('i', ctypes.c_size_t), ('j', ctypes.c_size_t)]
        job = k32.CreateJobObjectW(None, None)
        comprobar(job, 'job')
        info = EXT()
        info.Basic.LimitFlags = 0x100 | 0x8 | 0x2000  # memoria por proceso, nº de procesos, cerrar = matar
        info.Basic.ActiveProcessLimit = 1
        info.ProcessMemoryLimit = 512 * 1024 * 1024
        comprobar(k32.SetInformationJobObject(job, 9, ctypes.byref(info), ctypes.sizeof(info)), 'límites')
        comprobar(k32.AssignProcessToJobObject(job, k32.GetCurrentProcess()), 'asignar job')

        # Integridad baja: la carpeta del ejercicio se marca como "baja" y el proceso baja a ese nivel.
        # Desde ahí Windows no le deja escribir en las carpetas normales del usuario (ni en .env, ni en data/).
        sd = ctypes.c_void_p()
        comprobar(adv.ConvertStringSecurityDescriptorToSecurityDescriptorW(w.LPCWSTR('S:(ML;OICI;NW;;;LW)'), 1, ctypes.byref(sd), None), 'descriptor')
        presente, defecto, sacl = w.BOOL(), w.BOOL(), ctypes.c_void_p()
        comprobar(adv.GetSecurityDescriptorSacl(sd, ctypes.byref(presente), ctypes.byref(sacl), ctypes.byref(defecto)), 'sacl')
        adv.SetNamedSecurityInfoW.argtypes = [w.LPWSTR, ctypes.c_int, w.DWORD, ctypes.c_void_p, ctypes.c_void_p, ctypes.c_void_p, ctypes.c_void_p]
        comprobar(adv.SetNamedSecurityInfoW(base, 1, 0x10, None, None, None, sacl) == 0, 'etiqueta')

        token = H()
        adv.OpenProcessToken.argtypes = [H, w.DWORD, ctypes.POINTER(H)]
        comprobar(adv.OpenProcessToken(k32.GetCurrentProcess(), 0x80 | 0x8, ctypes.byref(token)), 'token')
        sid = ctypes.c_void_p()
        comprobar(adv.ConvertStringSidToSidW(w.LPCWSTR('S-1-16-4096'), ctypes.byref(sid)), 'sid')
        class TML(ctypes.Structure):
            _fields_ = [('Sid', ctypes.c_void_p), ('Attributes', w.DWORD)]
        tml = TML(sid, 0x20)
        adv.GetLengthSid.argtypes = [ctypes.c_void_p]
        adv.SetTokenInformation.argtypes = [H, ctypes.c_int, ctypes.c_void_p, w.DWORD]
        comprobar(adv.SetTokenInformation(token, 25, ctypes.byref(tml), ctypes.sizeof(tml) + adv.GetLengthSid(sid)), 'integridad')
        for m in [m for m in sys.modules if m == 'ctypes' or m.startswith(('ctypes.', '_ctypes'))]:
            del sys.modules[m]

    # Lo que se puede leer: la carpeta del ejercicio y la instalación de Python.
    home = os.path.normcase(os.path.expanduser('~'))
    lect = [base]
    for p in [sys.prefix, sys.base_prefix, sys.exec_prefix, sys.base_exec_prefix, *sys.path]:
        if p:
            p = os.path.normcase(os.path.abspath(p))
            if p != home and len(p) > 3 and p not in lect:
                lect.append(p)

    PROHIBIDO = ('subprocess.', 'os.system', 'os.exec', 'os.spawn', 'os.posix_spawn', 'os.fork', 'os.startfile', 'os.kill',
                 'os.symlink', 'os.link', 'os.add_dll_directory', 'ctypes.', '_winapi.', 'winreg.', 'msvcrt.', 'gc.get_',
                 'sqlite3.enable_load_extension', 'sqlite3.load_extension', 'webbrowser.', 'socket.getaddrinfo',
                 'socket.gethost', 'socket.sendto', 'socket.sendmsg', 'pty.', 'resource.')
    RUTAS = ('os.listdir', 'os.scandir', 'os.remove', 'os.rmdir', 'os.mkdir', 'os.rename', 'os.chmod', 'os.utime', 'os.truncate',
             'os.chown', 'shutil.', 'sqlite3.connect', 'glob.glob', 'os.chdir')
    SOLO_LEER = ('os.listdir', 'os.scandir', 'glob.glob', 'os.chdir')
    FUERA = 'En los ejercicios solo puedes usar archivos de la carpeta del ejercicio.'

    # Todo lo que usa el vigilante va en argumentos por defecto: así el código del estudiante no puede
    # cambiarlo aunque toque os.path, builtins o el módulo os.
    def vigilante(ev, args, _full=nt._getfullpathname, _low=str.lower, _sw=str.startswith, _inst=isinstance, _str=str,
                  _bytes=bytes, _int=int, _tuple=tuple, _len=len, _fs=os.fspath, _TE=TypeError, _has=hasattr, _dec=bytes.decode,
                  _base=base, _lect=tuple(lect), _sep=os.sep, _proh=PROHIBIDO, _rutas=RUTAS, _solo=SOLO_LEER, _fuera=FUERA,
                  _PE=PermissionError, _IE=ImportError, _W=(os.O_WRONLY | os.O_RDWR | os.O_APPEND | os.O_CREAT | os.O_TRUNC)):
        def dentro(p, raices):
            if _inst(p, _int):
                return True  # descriptor ya abierto
            try:
                p = _fs(p)
            except _TE:
                return False
            if _inst(p, _bytes):
                p = _dec(p, 'utf-8', 'replace')
            if p in ('', ':memory:', 'nul', 'NUL'):
                return True
            if _sw(_low(p), 'file:'):
                return False
            p = _low(_full(p))
            for r in raices:
                if p == r or _sw(p, r + _sep):
                    return True
            return False
        if ev == 'import':
            if args[0] in ('ctypes', '_ctypes'):  # ya se usó para preparar la jaula: después, ni importarlo
                raise _IE('ctypes no está disponible en los ejercicios.')
            return
        if ev == 'open':
            ruta, modo, flags = args
            escribe = (_inst(modo, _str) and ('w' in modo or 'a' in modo or 'x' in modo or '+' in modo)) or (_inst(flags, _int) and (flags & _W))
            if not dentro(ruta, (_base,) if escribe else _lect):
                raise _PE(_fuera)
            return
        if ev == 'socket.bind' or ev == 'socket.connect':
            dire = args[1]
            if _inst(dire, _tuple) and _len(dire) >= 2 and dire[0] == '127.0.0.1' and (dire[1] == 0 or dire[1] >= 49152):
                return  # el par de sockets interno de asyncio
            raise _PE('En los ejercicios no hay acceso a la red.')
        for pre in _proh:
            if _sw(ev, pre):
                raise _PE('Esa operación no está permitida en los ejercicios: ' + ev)
        for pre in _rutas:
            if _sw(ev, pre):
                for a in args:
                    if a is None or _inst(a, _int) or not (_inst(a, _str) or _inst(a, _bytes) or _has(a, '__fspath__')):
                        continue
                    if not dentro(a, _lect if ev in _solo else (_base,)):
                        raise _PE(_fuera)
                return

    sys.addaudithook(vigilante)

    resultados = []
    def check(nombre, fn, _R=resultados, _ok=bool, _tn=type, _s=str):
        try:
            ok = _ok(fn())
        except BaseException as e:
            ok = False
            nombre = f'{nombre} ({_tn(e).__name__}: {_s(e)[:80]})'
        _R.append([nombre, ok])
    def fin(_R=resultados, _m=marca, _d=json.dumps, _p=print):
        _p('\n' + _m + _d(_R, ensure_ascii=False), flush=True)
    return check, fin

check, fin = _preparar()
del _preparar
