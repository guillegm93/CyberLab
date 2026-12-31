<?php
$proyecto = "CyberLab";
$version = "0.1.0";
require_once __DIR__ . '/includes/header.php';
?>
<div class="app-layout">
    <?php require_once __DIR__ . '/includes/sidebar.php'; ?>
    <main class="main-content">
        <header class="main-header">
            <div>
                <h1>Bienvenido a CyberLab</h1>
                <p>Laboratorio de Ciberseguridad e IA</p>
            </div>
        </header>
        <section class="card">
            <h2 class="card-title">Estado de la plataforma</h2>
            <hr class="divider">
            <p>
                <strong>Proyecto:</strong>
                <?php echo htmlspecialchars($proyecto); ?>
            </p>
            <p>
                <strong>Version:</strong>
                <?php echo htmlspecialchars($version); ?>
            </p>
            <p class="text-success">
                PHP está funcionando correctamente dentro de Docker.
            </p>
        </section>
    </main>
</div>
<?php
require_once __DIR__ . '/includes/footer.php';
?>