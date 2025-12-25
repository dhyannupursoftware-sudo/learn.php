<?php 

session_start();

$_SESSION["dhyan"] = "hello my name is dhyan";


echo "<b>session are showing to the output : </b><br>";
echo $_SESSION["dhyan"];
?>