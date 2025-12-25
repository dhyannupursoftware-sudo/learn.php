<?php

if (isset($_FILES['image'])){
 echo "<pre>";
 print_r($_FILES);
echo "</pre>";
}

$file_name = $_FILES['image']['name'];
$file_size = $_FILES['image']['size'];
$file_type = $_FILES['image']['type'];
$file_tmp = $_FILES['image']['tmp_name'];

move_uploaded_file($file_tmp, "photos-dk/" . $file_name) ;

?>

<!DOCTYPE html>
<html lang="en">
<head>
    <title>Image Upload</title>
</head>
<body>

<form action="" method="POST" enctype="multipart/form-data">
    <input type="file" name="image" required><br><br>
    <input type="submit" value="Upload">
</form>

</body>
</html>
