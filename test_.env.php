<?php
// php
// Save this file as test_.env in the same folder as .env and run with: php test_.env [--create-sample-migrations]

$root = __DIR__;
$envPath = $root . DIRECTORY_SEPARATOR . '.env';
$migrationsDir = $root . DIRECTORY_SEPARATOR . 'database' . DIRECTORY_SEPARATOR . 'migrations';

function readEnvFile($path)
{
    if (!is_readable($path))
        return null;
    $lines = file($path, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
    $vars = [];
    foreach ($lines as $line) {
        $line = trim($line);
        if ($line === '' || $line[0] === '#')
            continue;
        if (strpos($line, '=') === false)
            continue;
        list($k, $v) = explode('=', $line, 2);
        $k = trim($k);
        $v = trim($v);
        // remove surrounding quotes
        if ((substr($v, 0, 1) === '"' && substr($v, -1) === '"') || (substr($v, 0, 1) === "'" && substr($v, -1) === "'")) {
            $v = substr($v, 1, -1);
        }
        $vars[$k] = $v;
    }
    return $vars;
}

function info($msg)
{
    echo "[INFO] $msg\n";
}
function pass($msg)
{
    echo "[PASS] $msg\n";
}
function fail($msg)
{
    echo "[FAIL] $msg\n";
}

if (!file_exists($envPath)) {
    fail(".env not found at: $envPath");
    exit(2);
}

$env = readEnvFile($envPath);
if ($env === null) {
    fail("Unable to read .env");
    exit(2);
}

$required = ['DB_CONNECTION', 'DB_HOST', 'DB_PORT', 'DB_DATABASE', 'DB_USERNAME'];
$missing = [];
$invalid = [];

foreach ($required as $key) {
    if (!isset($env[$key]) || trim($env[$key]) === '')
        $missing[] = $key;
}

if (!empty($missing)) {
    fail("Missing required env keys: " . implode(', ', $missing));
} else {
    pass("Required env keys present.");
}

// Validate DB_CONNECTION
if (isset($env['DB_CONNECTION'])) {
    if (strtolower($env['DB_CONNECTION']) !== 'mysql') {
        $invalid[] = "DB_CONNECTION should be 'mysql' (found '{$env['DB_CONNECTION']}')";
    } else {
        pass("DB_CONNECTION is mysql");
    }
}

if (!empty($invalid)) {
    foreach ($invalid as $m)
        fail($m);
    $status = 1;
} elseif (!empty($missing)) {
    $status = 1;
} else {
    $status = 0;
}

// Check migrations directory
if (!is_dir($migrationsDir)) {
    info("Migrations directory not found. Creating: $migrationsDir");
    if (!mkdir($migrationsDir, 0777, true)) {
        fail("Failed to create migrations directory.");
        exit(3);
    }
    pass("Created migrations directory.");
}

$files = array_values(array_filter(scandir($migrationsDir), function ($f) {
    if ($f === '.' || $f === '..' || $f === '.gitkeep')
        return false;
    return preg_match('/^\d{4}_\d{2}_\d{2}_\d{6}_.*\.php$/', $f) || substr($f, -4) === '.php';
}));

if (empty($files)) {
    info("No migration files found in database/migrations.");
    info("You can create migrations using artisan, e.g.:");
    info("  php artisan make:migration create_users_table --create=users");
    info("  php artisan make:migration add_field_to_table --table=table_name");
} else {
    pass("Found migration files:");
    foreach ($files as $f)
        info("  - $f");
}

// If user asked to create sample migrations, generate files
$createSamples = in_array('--create-sample-migrations', $argv);

if ($createSamples) {
    $now = time();
    $createTimestamp = function ($offsetSeconds = 0) use (&$now) {
        $t = $now + $offsetSeconds;
        return date('Y_m_d_His', $t);
    };

    $templates = [];

    // users table
    $ts1 = $createTimestamp(0);
    $fname1 = $migrationsDir . DIRECTORY_SEPARATOR . $ts1 . '_create_users_table.php';
    $class1 = 'CreateUsersTable';
    $content1 = <<<PHP
<?php

use Illuminate\\Database\\Migrations\\Migration;
use Illuminate\\Database\\Schema\\Blueprint;
use Illuminate\\Support\\Facades\\Schema;

class $class1 extends Migration
{
    public function up()
    {
        Schema::create('users', function (Blueprint \$table) {
            \$table->id();
            \$table->string('name');
            \$table->string('email')->unique();
            \$table->timestamp('email_verified_at')->nullable();
            \$table->string('password')->nullable();
            \$table->rememberToken();
            \$table->timestamps();
        });
    }

    public function down()
    {
        Schema::dropIfExists('users');
    }
}
PHP;
    $templates[$fname1] = $content1;

    // posts table
    $ts2 = $createTimestamp(1);
    $fname2 = $migrationsDir . DIRECTORY_SEPARATOR . $ts2 . '_create_posts_table.php';
    $class2 = 'CreatePostsTable';
    $content2 = <<<PHP
<?php

use Illuminate\\Database\\Migrations\\Migration;
use Illuminate\\Database\\Schema\\Blueprint;
use Illuminate\\Support\\Facades\\Schema;

class $class2 extends Migration
{
    public function up()
    {
        Schema::create('posts', function (Blueprint \$table) {
            \$table->id();
            \$table->foreignId('user_id')->constrained('users')->onDelete('cascade');
            \$table->string('title');
            \$table->text('body')->nullable();
            \$table->timestamps();
        });
    }

    public function down()
    {
        Schema::dropIfExists('posts');
    }
}
PHP;
    $templates[$fname2] = $content2;

    foreach ($templates as $file => $content) {
        if (file_exists($file)) {
            info("Skipping existing file: $file");
            continue;
        }
        if (file_put_contents($file, $content) === false) {
            fail("Failed to write migration file: $file");
        } else {
            pass("Created migration: $file");
        }
    }

    info("Sample migrations created. Run the following in project root to apply:");
    info("  php artisan config:clear");
    info("  php artisan migrate");
    // creating sample migrations is a success action; keep status 0 unless earlier errors
    $status = $status === 0 ? 0 : $status;
}

exit($status);