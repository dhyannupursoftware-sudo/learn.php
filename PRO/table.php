<?php 

$serverName = "localhost";
$userName = "root";
$userPassword = "";
$dbname = "hello";

$create = new mysqli($serverName,$userName,$userPassword,$dbname);

if ($create->connect_error){
    echo "connection failed !!".$create->connect_error;
}else{
    echo "<b>successfully connected.</b><br>";
}

$sql = "CREATE TABLE user (
id INT AUTO_INCREMENT PRIMARY KEY,
email varchar(100),
pass varchar(100),
FullName varchar(100),
mobile varchar(100),
reg_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP);";

if ($create->query($sql)=== TRUE){
    echo "table successfully created.";
}else{
    echo "table are not created !!".$create->error;
}
$create->close();


?>