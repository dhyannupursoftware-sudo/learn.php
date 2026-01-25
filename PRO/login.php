<?php
$conn = new mysqli("localhost","root","","hello");

$id = "";
$email = "";
$password = "";
$fullname = "";
$mobile = "";
$error = "";

/* EDIT DATA LOAD */
if(isset($_GET['id'])){
    $id = $_GET['id'];
    $res = $conn->query("SELECT * FROM user WHERE id='$id'");
    $row = $res->fetch_assoc();
    $email = $row['email'];
    $password = $row['password'];
    $fullname = $row['FullName'];
    $mobile = $row['mobile'];
}

/* FORM SUBMIT */
if(isset($_POST['submit'])){
    $email = $_POST['email'];
    $password = $_POST['password'];
    $fullname = $_POST['FullName'];
    $mobile = $_POST['mobile'];
    $id = $_POST['id'];

    // 🔴 EMAIL DUPLICATE CHECK
    if($id == ""){
        $check = $conn->query("SELECT * FROM user WHERE email='$email'");
    } else {
        $check = $conn->query("SELECT * FROM user WHERE email='$email' AND id!='$id'");
    }

    if($check->num_rows > 0){
        $error = "❌ This email already exists!";
    } else {
        if($id == ""){
            $conn->query("INSERT INTO user(email,password,FullName,mobile)
                           VALUES('$email','$password','$fullname','$mobile')");
        } else {
            $conn->query("UPDATE user SET 
                           email='$email',
                           password='$password',
                           FullName='$fullname',
                           mobile='$mobile'
                           WHERE id='$id'");
        }
        header("Location: view.php");
        exit();
    }
}
?>

<!DOCTYPE html>
<html lang="en">
<head>
<title>Add / Edit User</title>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">

<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">

<style>
    body{
        background: linear-gradient(135deg,#c7d2fe,#e0f2fe);
        min-height:100vh;
    }
    .card{
        border-radius:18px;
        box-shadow:0 10px 25px rgba(0,0,0,0.15);
    }
    .form-control{
        border-radius:10px;
        padding:10px;
    }
    .form-control:focus{
        border-color:#6366f1;
        box-shadow:0 0 0 .2rem rgba(99,102,241,.25);
    }
    .btn-success{
        border-radius:10px;
        font-weight:600;
        letter-spacing:.5px;
    }
</style>
</head>

<body>

<div class="container d-flex align-items-center justify-content-center" style="min-height:100vh;">
    <div class="card p-4 col-md-6 col-lg-5">

        <h3 class="text-center text-primary fw-bold mb-3">
            <?= $id ? "✏️ Edit User" : "➕ Add New User" ?>
        </h3>

        <p class="text-center text-muted mb-3">Fill the details below</p>

        <?php if($error){ ?>
            <div class="alert alert-danger text-center fw-semibold"><?= $error ?></div>
        <?php } ?>

        <form method="post">
            <input type="hidden" name="id" value="<?= $id ?>">

            <div class="mb-3">
                <label class="form-label fw-semibold">Email</label>
                <input type="email" name="email" value="<?= $email ?>" class="form-control" placeholder="Enter email" required>
            </div>

            <div class="mb-3">
                <label class="form-label fw-semibold">Password</label>
                <input type="text" name="password" value="<?= $password ?>" class="form-control" placeholder="Enter password" required>
            </div>

            <div class="mb-3">
                <label class="form-label fw-semibold">Full Name</label>
                <input type="text" name="FullName" value="<?= $fullname ?>" class="form-control" placeholder="Enter full name" required>
            </div>

            <div class="mb-4">
                <label class="form-label fw-semibold">Mobile</label>
                <input type="text" name="mobile" value="<?= $mobile ?>" class="form-control" placeholder="Enter mobile number" required>
            </div>

            <button type="submit" name="submit" class="btn btn-success w-100 py-2 fs-5">
                <?= $id ? "Update User" : "Add User" ?>
            </button>

            <a href="view.php" class="btn btn-outline-secondary w-100 mt-3">⬅ Back to List</a>
        </form>

    </div>
</div>

</body>
</html>
