<?php 
include "db.php";

if(isset($_POST["submit"])){

    $email    = $_POST['email'];
    $password = $_POST['password'];
    $fullName = $_POST['FullName'];
    $mobile   = $_POST['mobile'];

    if (
        $email == "" ||
        $password == "" ||
        $fullName == "" ||
        $mobile == ""
    ) {
        echo "<p style='color:red; text-align:center;'>
              <b>Please fill this form !!</b>
              </p>";
    } 
    else {
        $sql = "INSERT INTO user (email,password,FullName,mobile)
                VALUES ('$email','$password','$fullName','$mobile')";

        if($create->query($sql) === true){
            header("Location: view.php");
            exit();
        }else{
            echo "ERROR !! " . $create->error;
        }
    }
}
?>
