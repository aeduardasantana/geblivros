<?php
declare(strict_types=1);
// Homologação isolada. Não recebe dados pessoais, dinheiro ou arquivos reais.
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');
header('X-Robots-Tag: noindex, nofollow');
function respond(int $code, array $data): void {
    http_response_code($code);
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}
ini_set('session.use_strict_mode', '1');
ini_set('session.use_only_cookies', '1');
session_name('GEBLIVROS_DEMO');
// Restrict cookie to the directory of this endpoint.
session_set_cookie_params(['lifetime'=>0,'path'=>rtrim(dirname($_SERVER['SCRIPT_NAME'] ?? '/homologacao/api.php'),'/').'/','secure'=>!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off','httponly'=>true,'samesite'=>'Strict']);
if (!session_start()) respond(503, ['error'=>'Sessão indisponível.']);
if (!isset($_SESSION['csrf'])) $_SESSION['csrf'] = bin2hex(random_bytes(32));
$catalog = [
 'demo-guia'=>['id'=>'demo-guia','title'=>'Guia de organização pessoal','category'=>'Desenvolvimento','type'=>'Guia digital','cents'=>1990],
 'demo-planilha'=>['id'=>'demo-planilha','title'=>'Kit de planejamento de negócios','category'=>'Empresarial','type'=>'Kit digital','cents'=>2990]
];
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
if ($method === 'GET') respond(200,['mode'=>'DEMO','catalog'=>array_values($catalog),'csrf'=>$_SESSION['csrf'],'orders'=>array_values($_SESSION['orders'] ?? [])]);
if ($method !== 'POST') {header('Allow: GET, POST'); respond(405,['error'=>'Método não permitido.']);}
if (stripos($_SERVER['CONTENT_TYPE'] ?? '', 'application/json') !== 0) respond(415,['error'=>'Use JSON.']);
$raw=file_get_contents('php://input',false,null,0,8193);
if ($raw === false || strlen($raw)>8192) respond(413,['error'=>'Requisição muito grande.']);
$d=json_decode($raw,true);
if (!is_array($d)) respond(400,['error'=>'JSON inválido.']);
if (!is_string($d['csrf'] ?? null) || !hash_equals($_SESSION['csrf'],$d['csrf'])) respond(403,['error'=>'Sessão inválida. Atualize a página.']);
$action=$d['action'] ?? '';
if ($action === 'reset') {unset($_SESSION['orders']); respond(200,['mode'=>'DEMO','orders'=>[]]);}
if ($action !== 'create') respond(400,['error'=>'Operação desconhecida.']);
$ids=$d['items'] ?? null; $market=$d['market'] ?? null;
if (!is_array($ids) || count($ids)<1 || count($ids)>count($catalog) || !in_array($market,['BR','INT'],true) || ($d['ack'] ?? false)!==true) respond(422,['error'=>'Revise os itens, local e aceite da demonstração.']);
$items=[]; $total=0; $seen=[];
foreach ($ids as $id) {
 if (!is_string($id) || !isset($catalog[$id]) || isset($seen[$id])) respond(422,['error'=>'Produto inválido ou duplicado.']);
 $seen[$id]=true; $items[]=$catalog[$id]; $total+=$catalog[$id]['cents'];
}
$key=$d['request_id'] ?? null;
if (!is_string($key) || !preg_match('/^[a-f0-9]{32}$/D',$key)) respond(422,['error'=>'Identificador de operação inválido.']);
$signature=hash('sha256',json_encode([$ids,$market]));
$orders=$_SESSION['orders'] ?? [];
if (isset($orders[$key])) {
 if ($orders[$key]['signature']!==$signature) respond(409,['error'=>'Identificador já utilizado em outro pedido.']);
 respond(200,['mode'=>'DEMO','order'=>$orders[$key]]);
}
if (count($orders)>=20) respond(429,['error'=>'Limite de 20 pedidos de teste. Limpe a sessão para continuar.']);
$order=['id'=>'DEMO-'.strtoupper(bin2hex(random_bytes(6))),'status'=>'SIMULADO_SEM_COBRANCA','items'=>$items,'total_cents'=>$total,'currency'=>'BRL','provider_candidate'=>$market==='BR'?'InfinitePay':'PayPal','created_at'=>gmdate('c'),'signature'=>$signature];
$_SESSION['orders'][$key]=$order;
respond(201,['mode'=>'DEMO','order'=>$order]);
