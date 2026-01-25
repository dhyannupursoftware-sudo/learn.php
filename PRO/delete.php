<?php
$create = new mysqli("localhost","root","","hello");
$id=$_GET['id'];
$create->query("DELETE FROM user WHERE id=$id");
header("Location: view.php");
?>
