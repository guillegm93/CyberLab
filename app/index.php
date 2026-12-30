<?php
$proyecto = "CyberLab";
$version = "0.1.0";
require_once __DIR__ . '/includes/header.php';
?>
<main class="container">
    <section class="card">
        <h1>Bienvenido a <?php echo htmlspecialchars($proyecto); ?></h1>
        <p>Laboratorio de Ciberseguridad e IA</p>
        <hr class="divider">
        <p><strong>Version:</strong> <?php echo htmlspecialchars($version); ?></p>
        <p class="text-success">PHP está funcionando correctamente dentro de Docker.</p>
    </section>
</main>
<?php
require_once __DIR__ . '/includes/footer.php';
?>