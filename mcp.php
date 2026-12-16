<?php
ini_set('display_errors', '0');
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

$data = json_decode(<<<'JSON'
{
 "name": "The NOX Projects",
 "ventures": {
  "studio": {
   "name": "NOX Studio",
   "kind": "Design studio",
   "summary": "An Alberta design and software studio that builds brand kits, websites, mobile apps, web apps and custom software for small businesses and startups.",
   "page": "https://thenoxprojects.com/ventures/studio/",
   "website": "https://www.noxstdio.com"
  },
  "archive": {
   "name": "NOX Archive",
   "kind": "Workspace app",
   "summary": "Shared docs and notes, tasks, Kanban, backlogs, sprints, story points, progress reports, group and direct messaging, an encrypted vault for API keys, and Google Drive import and export on web and Android.",
   "page": "https://thenoxprojects.com/ventures/archive/",
   "website": "https://noxarchive.ca"
  },
  "afterhours": {
   "name": "NOX Afterhours",
   "kind": "Luxury streetwear",
   "summary": "A luxury streetwear label for city nightlife.",
   "page": "https://thenoxprojects.com/ventures/afterhours/"
  }
 },
 "contact": {
  "email": "thenoxprojects@gmail.com",
  "based": "Alberta, serving Edmonton and Calgary",
  "linkedin": "https://www.linkedin.com/in/tanmaymalik/",
  "instagram": "https://www.instagram.com/i_tanmaymalik/"
 }
}
JSON, true);

function reply($status, $body = null) {
  http_response_code($status);
  if ($body !== null) echo json_encode($body, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
  exit;
}
function result($id, $result) { reply(200, ['jsonrpc' => '2.0', 'id' => $id, 'result' => $result]); }
function fail($id, $code, $message, $status = 200) {
  reply($status, ['jsonrpc' => '2.0', 'id' => $id, 'error' => ['code' => $code, 'message' => $message]]);
}
function text($id, $value, $isError = false) {
  $out = is_string($value) ? $value : json_encode($value, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
  result($id, ['content' => [['type' => 'text', 'text' => $out]], 'isError' => $isError]);
}

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '' && $origin !== 'https://thenoxprojects.com') reply(403);
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') { header('Allow: POST'); reply(405); }

$raw = file_get_contents('php://input', false, null, 0, 8193);
if (strlen($raw) > 8192) fail(null, -32600, 'Request too large', 413);
$req = json_decode($raw, true, 16);
if (!is_array($req)) fail(null, -32700, 'Parse error', 400);
if (!isset($req['method']) || !is_string($req['method'])) fail(null, -32600, 'Invalid request', 400);
if (!array_key_exists('id', $req)) reply(202);
$id = $req['id'];
if (!is_int($id) && !is_string($id)) fail(null, -32600, 'Invalid request', 400);
$params = isset($req['params']) && is_array($req['params']) ? $req['params'] : [];

switch ($req['method']) {
  case 'initialize':
    $known = ['2025-06-18', '2025-03-26'];
    $asked = $params['protocolVersion'] ?? '';
    result($id, [
      'protocolVersion' => in_array($asked, $known, true) ? $asked : $known[0],
      'capabilities' => ['tools' => new stdClass()],
      'serverInfo' => ['name' => 'thenoxprojects', 'title' => $data['name'], 'version' => '1.0.0'],
    ]);
  case 'ping':
    result($id, new stdClass());
  case 'tools/list':
    $none = ['type' => 'object', 'properties' => new stdClass()];
    result($id, ['tools' => [
      ['name' => 'list_ventures', 'description' => 'List the ventures of ' . $data['name'] . '.', 'inputSchema' => $none],
      ['name' => 'get_venture', 'description' => 'Details for one venture.', 'inputSchema' => [
        'type' => 'object',
        'properties' => ['venture' => ['type' => 'string', 'enum' => array_keys($data['ventures'])]],
        'required' => ['venture'],
      ]],
      ['name' => 'get_contact', 'description' => 'How to contact ' . $data['name'] . '.', 'inputSchema' => $none],
    ]]);
  case 'tools/call':
    $tool = $params['name'] ?? '';
    if ($tool === 'list_ventures') text($id, $data['ventures']);
    if ($tool === 'get_contact') text($id, $data['contact']);
    if ($tool === 'get_venture') {
      $slug = $params['arguments']['venture'] ?? null;
      if (is_string($slug) && isset($data['ventures'][$slug])) text($id, $data['ventures'][$slug]);
      text($id, 'Unknown venture. Use studio, archive or afterhours.', true);
    }
    fail($id, -32602, 'Unknown tool');
  default:
    fail($id, -32601, 'Method not found');
}
