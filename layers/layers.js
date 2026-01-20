var wms_layers = [];


        var lyr_GoogleMaps_0 = new ol.layer.Tile({
            'title': 'Google Maps',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });
var format_DesaSumatera_1 = new ol.format.GeoJSON();
var features_DesaSumatera_1 = format_DesaSumatera_1.readFeatures(json_DesaSumatera_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DesaSumatera_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DesaSumatera_1.addFeatures(features_DesaSumatera_1);
var lyr_DesaSumatera_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DesaSumatera_1, 
                style: style_DesaSumatera_1,
                popuplayertitle: 'Desa Sumatera',
                interactive: true,
                title: '<img src="styles/legend/DesaSumatera_1.png" /> Desa Sumatera'
            });
var format_jalan_2 = new ol.format.GeoJSON();
var features_jalan_2 = format_jalan_2.readFeatures(json_jalan_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_jalan_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_jalan_2.addFeatures(features_jalan_2);
var lyr_jalan_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_jalan_2, 
                style: style_jalan_2,
                popuplayertitle: 'jalan',
                interactive: true,
                title: '<img src="styles/legend/jalan_2.png" /> jalan'
            });
var format_bangunan_3 = new ol.format.GeoJSON();
var features_bangunan_3 = format_bangunan_3.readFeatures(json_bangunan_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_bangunan_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_bangunan_3.addFeatures(features_bangunan_3);
var lyr_bangunan_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_bangunan_3, 
                style: style_bangunan_3,
                popuplayertitle: 'bangunan',
                interactive: true,
    title: 'bangunan<br />\
    <img src="styles/legend/bangunan_3_0.png" /> brilink<br />\
    <img src="styles/legend/bangunan_3_1.png" /> gampoeng<br />\
    <img src="styles/legend/bangunan_3_2.png" /> masjid<br />\
    <img src="styles/legend/bangunan_3_3.png" /> rumah adat<br />\
    <img src="styles/legend/bangunan_3_4.png" /> toko alehsa<br />\
    <img src="styles/legend/bangunan_3_5.png" /> <br />' });

lyr_GoogleMaps_0.setVisible(true);lyr_DesaSumatera_1.setVisible(true);lyr_jalan_2.setVisible(true);lyr_bangunan_3.setVisible(true);
var layersList = [lyr_GoogleMaps_0,lyr_DesaSumatera_1,lyr_jalan_2,lyr_bangunan_3];
lyr_DesaSumatera_1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'KD_PROV': 'KD_PROV', 'KD_KABKOTA': 'KD_KABKOTA', 'KD_KEC': 'KD_KEC', 'KD_DESA': 'KD_DESA', 'NM_PROV': 'NM_PROV', 'NM_KABKOTA': 'NM_KABKOTA', 'NM_KEC': 'NM_KEC', 'NM_DESA': 'NM_DESA', 'LUAS_DESA': 'LUAS_DESA', });
lyr_jalan_2.set('fieldAliases', {'id': 'id', 'nm_jalan': 'nm_jalan', 'jns_jln': 'jns_jln', 'pjg_jln': 'pjg_jln', });
lyr_bangunan_3.set('fieldAliases', {'id': 'id', 'nm_bgn': 'nm_bgn', 'jns_bgn': 'jns_bgn', 'luas_bgn': 'luas_bgn', 'foto': 'foto', });
lyr_DesaSumatera_1.set('fieldImages', {'OBJECTID': 'TextEdit', 'KD_PROV': 'TextEdit', 'KD_KABKOTA': 'TextEdit', 'KD_KEC': 'TextEdit', 'KD_DESA': 'TextEdit', 'NM_PROV': 'TextEdit', 'NM_KABKOTA': 'TextEdit', 'NM_KEC': 'TextEdit', 'NM_DESA': 'TextEdit', 'LUAS_DESA': 'TextEdit', });
lyr_jalan_2.set('fieldImages', {'id': '', 'nm_jalan': '', 'jns_jln': '', 'pjg_jln': '', });
lyr_bangunan_3.set('fieldImages', {'id': 'TextEdit', 'nm_bgn': 'TextEdit', 'jns_bgn': 'TextEdit', 'luas_bgn': 'TextEdit', 'foto': 'TextEdit', });
lyr_DesaSumatera_1.set('fieldLabels', {'OBJECTID': 'no label', 'KD_PROV': 'no label', 'KD_KABKOTA': 'no label', 'KD_KEC': 'no label', 'KD_DESA': 'no label', 'NM_PROV': 'no label', 'NM_KABKOTA': 'no label', 'NM_KEC': 'no label', 'NM_DESA': 'no label', 'LUAS_DESA': 'no label', });
lyr_jalan_2.set('fieldLabels', {'id': 'no label', 'nm_jalan': 'no label', 'jns_jln': 'no label', 'pjg_jln': 'no label', });
lyr_bangunan_3.set('fieldLabels', {'id': 'no label', 'nm_bgn': 'no label', 'jns_bgn': 'no label', 'luas_bgn': 'no label', 'foto': 'no label', });
lyr_bangunan_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});