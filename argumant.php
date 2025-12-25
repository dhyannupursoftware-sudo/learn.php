<?php
function first (&$num){
   $num += 12;
 
}
function second($num){
    $num +=30;
}
$number= 3;
 first($number);
 echo"orignal value is $number <br>";

 second($number);
 echo"orignal value is $number<br>";
 
?>