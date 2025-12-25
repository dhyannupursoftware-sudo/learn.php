<?php
$cars= array("bmw","honda","kia","huandia");

$all=array_fill_keys($cars,"block");

echo"<pre>";
print_r ($all);
echo"</pre>";