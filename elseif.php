<?php
$per=23;

if($per>=80 && $per < 100){
    echo"you are first rank";
}elseif($per>=60 && $per < 80){
    echo "you are second rank";
}elseif($per>=40 && $per < 60){
    echo "you are third rank";
 } elseif($per>=20 && $per < 33){
    echo "you are fail";
 }else{
 echo "please enter a valid persantage";
 }
 ?>
