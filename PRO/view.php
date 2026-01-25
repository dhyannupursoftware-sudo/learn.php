<!DOCTYPE html>
<html lang="en">
<head>
    <title>User View</title>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    <!-- Bootstrap -->
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">

    <style>
        body {
            background: linear-gradient(to right, #dbeafe, #f0f9ff);
            transition: 0.3s;
        }
        .card {
            border-radius: 15px;
            box-shadow: 0px 8px 20px rgba(0,0,0,0.1);
        }
        .dark-mode {
            background: #121212 !important;
            color: white;
        }
        .dark-mode .card {
            background: #1e1e1e;
            color: white;
        }
        .dark-mode table {
            color: white;
        }
    </style>
</head>
<body>

<?php
$conn = new mysqli("localhost","root","","hello");
$result = $conn->query("SELECT * FROM user");
?>

<div class="container mt-5">
    <div class="card p-4">

        <!-- Header -->
        <div class="d-flex justify-content-between align-items-center mb-3">
            <h2 class="fw-bold text-primary m-0">👥 User Records</h2>
            <div>
                <button onclick="toggleDark()" class="btn btn-dark btn-sm me-2">🌙</button>
                <a href="login.php" class="btn btn-success">➕ Add User</a>
            </div>
        </div>

        <!-- Search -->
        <input type="text" id="search" class="form-control mb-3" placeholder="🔍 Search users...">

        <div class="table-responsive">
            <table class="table table-bordered table-hover text-center align-middle" id="userTable">
                <thead class="table-info">
                    <tr>
                        <th>ID</th>
                        <th>Email</th>
                        <th>Password</th>
                        <th>Full Name</th>
                        <th>Mobile</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                <?php while($row = $result->fetch_assoc()){ ?>
                    <tr>
                        <td><?= $row['id']; ?></td>
                        <td><?= $row['email']; ?></td>
                        <td><?= $row['password']; ?></td>
                        <td><?= $row['FullName']; ?></td>
                        <td><?= $row['mobile']; ?></td>
                        <td>
                            <a href="login.php?id=<?= $row['id']; ?>" class="btn btn-warning btn-sm">Edit</a>
                            <a href="delete.php?id=<?= $row['id']; ?>" class="btn btn-danger btn-sm">Delete</a>
                        </td>
                    </tr>
                <?php } ?>
                </tbody>
            </table>
        </div>

    </div>
</div>

<script>
/* SEARCH */
document.getElementById("search").addEventListener("keyup", function() {
    let filter = this.value.toLowerCase();
    let rows = document.querySelectorAll("#userTable tbody tr");
    rows.forEach(row => {
        row.style.display = row.innerText.toLowerCase().includes(filter) ? "" : "none";
    });
});

/* DARK MODE */
function toggleDark() {
    document.body.classList.toggle("dark-mode");
}
</script>

</body>
</html>
