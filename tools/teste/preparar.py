"""Monta tools/teste/.site: cópia de dist/ com um gancho window.__T para os testes automáticos.
Uso (na raiz do repositório): python3 build.py && python3 tools/teste/preparar.py
Depois: cd tools/teste/.site && python3 -m http.server 8765  (em segundo plano)"""
import pathlib, shutil
root = pathlib.Path(__file__).resolve().parents[2]
site = pathlib.Path(__file__).resolve().parent / '.site'
shutil.copytree(root / 'dist', site, dirs_exist_ok=True)
p = site / 'index.html'
s = p.read_text(encoding='utf-8')
HOOK = ("const VIEWS={};window.__T={get S(){return S},set S(v){S=v},VIEWS,get A(){return A},go,render,"
        "tab:(...a)=>tab(...a),top:()=>top_(),get UI(){return UI},get stack(){return stack},set stack(v){stack=v},"
        "save:()=>persist(),recomputePRs:()=>recomputePRs()};")
assert s.count('const VIEWS={};') == 1, 'gancho não encontrado'
p.write_text(s.replace('const VIEWS={};', HOOK, 1), encoding='utf-8')
print('ok', site)
