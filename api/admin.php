<?php
declare(strict_types=1);
require_once __DIR__ . '/config.php';
session_name('warcontry_admin');
session_set_cookie_params(['httponly' => true, 'secure' => true, 'samesite' => 'Strict']);
session_start();

if (isset($_GET['logout'])) {
    $_SESSION = [];
    session_destroy();
    header('Location: admin.php');
    exit;
}
$error = '';
$success = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['password'])) {
    if (password_verify((string)$_POST['password'], ADMIN_PASSWORD_HASH)) {
        session_regenerate_id(true);
        $_SESSION['admin'] = true;
        $_SESSION['admin_csrf'] = bin2hex(random_bytes(32));
        header('Location: admin.php');
        exit;
    }
    $error = 'Mot de passe incorrect.';
}
function h(string $v): string { return htmlspecialchars($v, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8'); }
function badge_api(string $method, array $payload = []): array {
    if (!defined('BADGES_WORKER_URL') || !defined('BADGES_ADMIN_SECRET') || strlen(BADGES_ADMIN_SECRET) < 32) {
        throw new RuntimeException('Configuration du service de badges manquante dans api/config.php.');
    }
    $options = ['http' => [
        'method' => $method,
        'header' => "Content-Type: application/json\r\nX-Badges-Admin-Secret: " . BADGES_ADMIN_SECRET . "\r\n",
        'content' => $method === 'POST' ? json_encode($payload, JSON_THROW_ON_ERROR) : '',
        'timeout' => 12,
        'ignore_errors' => true
    ]];
    $response = file_get_contents(rtrim(BADGES_WORKER_URL, '/') . '/admin/badges', false, stream_context_create($options));
    if ($response === false) throw new RuntimeException('Le Worker de badges ne répond pas.');
    $data = json_decode($response, true);
    if (!is_array($data)) throw new RuntimeException('Réponse invalide du Worker.');
    if (empty($data['ok'])) throw new RuntimeException((string)($data['error'] ?? 'Erreur du service de badges.'));
    return $data;
}
if (!empty($_SESSION['admin']) && $_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['badge_action'])) {
    if (!hash_equals((string)($_SESSION['admin_csrf'] ?? ''), (string)($_POST['csrf'] ?? ''))) {
        $error = 'Session de formulaire invalide. Recharge la page.';
    } else {
        try {
            badge_api('POST', [
                'username' => trim((string)($_POST['username'] ?? '')),
                'badgeId' => (string)($_POST['badge_id'] ?? ''),
                'action' => (string)$_POST['badge_action']
            ]);
            $success = $_POST['badge_action'] === 'grant' ? 'Badge attribué.' : 'Badge retiré.';
        } catch (Throwable $e) {
            $error = $e->getMessage();
            error_log('[War Contry badges admin] ' . $e->getMessage());
        }
    }
}
$badgeData = null;
$badgeError = '';
if (!empty($_SESSION['admin'])) {
    if (empty($_SESSION['admin_csrf'])) $_SESSION['admin_csrf'] = bin2hex(random_bytes(32));
    try { $badgeData = badge_api('GET'); }
    catch (Throwable $e) { $badgeError = $e->getMessage(); error_log('[War Contry badges admin] ' . $e->getMessage()); }
}
?><!doctype html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Administration — War Contry</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#08111f;color:#eef3fb;font:16px system-ui;padding:28px}main{max-width:1050px;margin:auto}section{background:#121f31;border:1px solid #293a50;border-radius:14px;padding:22px;margin:18px 0}input,select,button{font:inherit;padding:11px;border-radius:8px;border:1px solid #60738b;background:#0b1728;color:#eef3fb}button{background:#c99b42;color:#101827;font-weight:700;cursor:pointer}table{width:100%;border-collapse:collapse}td,th{text-align:left;padding:12px;border-bottom:1px solid #34445a}a{color:#f2c66d}.err{color:#ff9999}.ok{color:#8de0a5}.badge{display:inline-block;padding:4px 9px;margin:3px;border:1px solid #6b7890;border-radius:5px;background:#1a2a40;font-size:13px;font-weight:800;box-shadow:inset 0 1px #ffffff20}.muted{color:#aab8ca}form.inline{display:flex;gap:10px;flex-wrap:wrap}form.inline input{min-width:190px}
</style><main><h1>Administration — War Contry</h1>
<?php if (empty($_SESSION['admin'])): ?>
<section><h2>Connexion administrateur</h2><?php if($error): ?><p class="err"><?=h($error)?></p><?php endif; ?><form method="post"><label>Mot de passe administrateur<br><input type="password" name="password" required autocomplete="current-password"></label> <button>Se connecter</button></form></section>
<?php else: ?>
<p class="muted">Espace privé réservé aux administrateurs. <a href="?logout=1">Se déconnecter</a></p>
<?php if($error): ?><p class="err"><?=h($error)?></p><?php endif; ?><?php if($success): ?><p class="ok"><?=h($success)?></p><?php endif; ?>
<section><h2>Gestion des badges</h2><p class="muted">Attribue ou retire un badge à un compte War Contry. Le joueur choisira ensuite celui qu’il souhaite afficher depuis son espace personnel.</p>
<?php if($badgeError): ?><p class="err"><?=h($badgeError)?></p><?php else: ?>
<form method="post" class="inline"><input type="hidden" name="csrf" value="<?=h((string)$_SESSION['admin_csrf'])?>"><input type="text" name="username" placeholder="Pseudo du compte War Contry" minlength="3" maxlength="16" pattern="[A-Za-z0-9_]{3,16}" required><select name="badge_id" required><option value="">Choisir un badge</option><?php foreach(($badgeData['catalogue']??[]) as $b): ?><option value="<?=h((string)$b['id'])?>"><?=h((string)$b['name'])?></option><?php endforeach; ?></select><button name="badge_action" value="grant">Attribuer</button><button name="badge_action" value="revoke">Retirer</button></form>
<?php if(empty($badgeData['accounts'])): ?><p class="muted">Aucun compte vérifié trouvé.</p><?php else: ?><h3>Comptes et badges attribués</h3><table><thead><tr><th>Compte</th><th>Badges possédés</th></tr></thead><tbody><?php foreach($badgeData['accounts'] as $account): ?><tr><td><?=h((string)$account['username'])?></td><td><?php if(empty($account['badges'])): ?><span class="muted">Aucun</span><?php else: ?><?php foreach($account['badges'] as $b): ?><span class="badge" style="color:<?=h((string)$b['color'])?>"><?=h((string)$b['name'])?></span><?php endforeach; ?><?php endif; ?></td></tr><?php endforeach; ?></tbody></table><?php endif; ?>
<?php endif; ?></section>
<section><h2>Réclamations privées</h2><?php try { $rows = db()->query('SELECT claim_day,pseudo,claimed_at FROM claims ORDER BY claim_day DESC, claimed_at DESC')->fetchAll(); ?>
<?php if (!$rows): ?><p>Aucune demande pour le moment.</p><?php else: ?><table><thead><tr><th>Jour</th><th>Pseudo Minecraft</th><th>Date de réception</th></tr></thead><tbody><?php foreach($rows as $r): ?><tr><td><?=h((string)$r['claim_day'])?> décembre</td><td><?=h($r['pseudo'])?></td><td><?=h($r['claimed_at'])?></td></tr><?php endforeach; ?></tbody></table><?php endif; ?>
<?php } catch(Throwable $e) { echo '<p class="err">Impossible de lire la base de données des réclamations.</p>'; error_log($e->getMessage()); } ?></section>
<?php endif; ?></main></html>