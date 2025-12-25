<?php

function squre($e,$w){
    return "$e = $w" ;
}
$q=[2,7,9,4,6]; 
$c= ["bmw","honda","kia","huandia","kia"];

$newarray=array_map("squre",$q,$c);

echo "<pre>";

print_r($newarray);

echo "</pre>";








?>