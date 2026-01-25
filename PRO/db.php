<?php 

$serverName = "localhost";
$userName = "root";
$userPassword = "";
$dbname = "hello";

$create = new mysqli($serverName,$userName,$userPassword,$dbname);

if($create->connect_error){
    echo "connection lost !!".$create->connect_error;
}  else {
     echo "successfully connected.";
}

?>