<?php


$c= ["bmw","honda","kia","huandia","zx10r"];
$r= ["mango","lemon","orange","gareph","banana"];



array_multisort($c,$r);

echo "<pre>";
print_r($c);
echo "</pre>";

echo "<pre>";
print_r($r);
echo "</pre>";






?>