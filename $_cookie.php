<?php 

$cookie_name = "dhyan";
$cookie_value = "hello my name is dhyan";

setcookie($cookie_name,$cookie_value,time() + (36000 * 30),"/");



?>

<!DOCTYPE html>
<html lang="en">
<body>
    <?php 
     echo "<b>your cookie value is : </b>". $_COOKIE[$cookie_name];
    ?>
    
</body>
</html>