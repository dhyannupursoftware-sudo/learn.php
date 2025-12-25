<?php
$a=10;
$s=20;

function work(){
    global $a,$s;
    $a=$a + $s;
}
 work();
 echo $a;
?>