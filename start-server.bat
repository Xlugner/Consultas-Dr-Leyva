@echo off
echo Iniciando servidor local para Consultas Dr. Leyva...
echo.
echo Abriendo en: http://localhost:8000
echo Presiona Ctrl+C para detener el servidor
echo.
powershell -Command "& {Add-Type -AssemblyName System.Web; $listener = New-Object System.Net.HttpListener; $listener.Prefixes.Add('http://localhost:8000/'); $listener.Start(); Write-Host 'Servidor iniciado en http://localhost:8000'; Write-Host 'Presiona Ctrl+C para detener...'; try { while ($listener.IsListening) { $context = $listener.GetContext(); $request = $context.Request; $response = $context.Response; $localPath = $request.Url.LocalPath; if ($localPath -eq '/') { $localPath = '/index.html' }; $filePath = Join-Path (Get-Location) $localPath.TrimStart('/'); if (Test-Path $filePath) { $content = [System.IO.File]::ReadAllBytes($filePath); $response.ContentLength64 = $content.Length; $response.OutputStream.Write($content, 0, $content.Length) } else { $response.StatusCode = 404; $notFound = [System.Text.Encoding]::UTF8.GetBytes('404 - Archivo no encontrado'); $response.OutputStream.Write($notFound, 0, $notFound.Length) }; $response.OutputStream.Close() } } catch { Write-Host 'Servidor detenido' } finally { $listener.Stop() }}"
