# Vault-File

Cofre de documentos em Electron (HTML, CSS e JS): arquivar, assinar, abrir processos e buscar dentro dos arquivos.

## Como rodar
```bash
npm install
npm start
```
Para gerar instalador: `npm run dist`.

## Onde ficam os dados
Na pasta de dados do app (`~/.config/Vault-File` no Linux, `%APPDATA%\Vault-File` no Windows):
- `vault/<usuário>/` — arquivos arquivados (movidos do local original)
- `data/*.json` — usuários, documentos, assinaturas e processos (sem banco de dados)
- `data/index/` — texto extraído para a busca

## Recursos
- Login e criação de usuários (senha com scrypt + salt)
- Arquivar: move o arquivo para o cofre; cada usuário vê só a sua lista
- Assinar: usa os dados do cadastro + assinatura desenhada no Perfil; guarda o hash SHA-256 e mostra se o arquivo continua íntegro
- Processos: número automático, anexos, etapas, tramitação entre usuários, despachos e histórico
- Busca: ignora maiúsculas e acentos; por palavras (no mesmo trecho) ou frase exata; indexa PDF e arquivos de texto

A assinatura é fictícia e não tem validade jurídica.
