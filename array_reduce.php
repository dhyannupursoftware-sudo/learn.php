<?php

function squre($e,$v){
    return $e . "-" . $v ;
}
$c= ["bmw","honda","kia","huandia","kia"];

$newarray=array_reduce($c,"squre");

echo "<pre>";

print_r($newarray);

echo "</pre>";








?>