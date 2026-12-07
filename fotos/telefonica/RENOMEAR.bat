@echo off
setlocal enabledelayedexpansion

set "PASTA_ORIGEM=C:\Caminho\Da\Pasta\Origem"
set "PASTA_DESTINO=C:\Caminho\Da\Pasta\Destino"
set "LISTA=C:\Caminho\Da\Pasta\nomes.txt"

if not exist "%PASTA_DESTINO%" mkdir "%PASTA_DESTINO%"

set /a idx=0
for %%F in ("%PASTA_ORIGEM%\*.jpg" "%PASTA_ORIGEM%\*.png" "%PASTA_ORIGEM%\*.webp") do (
    set /a idx+=1
    set "NOVO_NOME="
    for /f "usebackq delims=" %%L in ("%LISTA%") do (
        set /a linha+=1
        if !linha! equ !idx! set "NOVO_NOME=%%L"
    )
    set "linha=0"
    if defined NOVO_NOME (
        copy /Y "%%F" "%PASTA_DESTINO%\!NOVO_NOME!%%~xF" >nul
        echo OK: "%%~nxF" -^> "!NOVO_NOME!%%~xF"
    )
)

echo Concluido!
pause