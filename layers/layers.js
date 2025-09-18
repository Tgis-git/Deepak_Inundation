var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });

        var lyr_GoogleHybrid_1 = new ol.layer.Tile({
            'title': 'Google Hybrid',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });

        var lyr_GoogleSatellite_2 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var lyr_FCC2024_3 = new ol.layer.Image({
        opacity: 1,
        
    title: 'FCC2024<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/FCC2024_3.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [8067865.585162, 2465853.971012, 8105253.493118, 2548457.044757]
        })
    });
var lyr_Mangrove_2024_4 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Mangrove_2024<br />\
    <img src="styles/legend/Mangrove_2024_4_0.png" /> Mudflats<br />\
    <img src="styles/legend/Mangrove_2024_4_1.png" /> Water<br />\
    <img src="styles/legend/Mangrove_2024_4_2.png" /> Sparse Mangrove<br />\
    <img src="styles/legend/Mangrove_2024_4_3.png" /> Dense Mangrove<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/Mangrove_2024_4.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [8067865.585162, 2465853.971012, 8105253.493118, 2548457.044757]
        })
    });
var format_2040_Inundation_5 = new ol.format.GeoJSON();
var features_2040_Inundation_5 = format_2040_Inundation_5.readFeatures(json_2040_Inundation_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_2040_Inundation_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_2040_Inundation_5.addFeatures(features_2040_Inundation_5);
var lyr_2040_Inundation_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_2040_Inundation_5, 
                style: style_2040_Inundation_5,
                popuplayertitle: '2040_Inundation',
                interactive: true,
                title: '<img src="styles/legend/2040_Inundation_5.png" /> 2040_Inundation'
            });
var format_DistanceLines_6 = new ol.format.GeoJSON();
var features_DistanceLines_6 = format_DistanceLines_6.readFeatures(json_DistanceLines_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DistanceLines_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DistanceLines_6.addFeatures(features_DistanceLines_6);
var lyr_DistanceLines_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DistanceLines_6, 
                style: style_DistanceLines_6,
                popuplayertitle: 'DistanceLines',
                interactive: true,
                title: '<img src="styles/legend/DistanceLines_6.png" /> DistanceLines'
            });
var format_HighTideLine_Bharuch_7 = new ol.format.GeoJSON();
var features_HighTideLine_Bharuch_7 = format_HighTideLine_Bharuch_7.readFeatures(json_HighTideLine_Bharuch_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_HighTideLine_Bharuch_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_HighTideLine_Bharuch_7.addFeatures(features_HighTideLine_Bharuch_7);
var lyr_HighTideLine_Bharuch_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_HighTideLine_Bharuch_7, 
                style: style_HighTideLine_Bharuch_7,
                popuplayertitle: 'HighTideLine_Bharuch',
                interactive: true,
                title: '<img src="styles/legend/HighTideLine_Bharuch_7.png" /> HighTideLine_Bharuch'
            });
var format_Suva_8 = new ol.format.GeoJSON();
var features_Suva_8 = format_Suva_8.readFeatures(json_Suva_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Suva_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Suva_8.addFeatures(features_Suva_8);
var lyr_Suva_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Suva_8, 
                style: style_Suva_8,
                popuplayertitle: 'Suva',
                interactive: true,
                title: '<img src="styles/legend/Suva_8.png" /> Suva'
            });
var format_Jageshwar_9 = new ol.format.GeoJSON();
var features_Jageshwar_9 = format_Jageshwar_9.readFeatures(json_Jageshwar_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Jageshwar_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Jageshwar_9.addFeatures(features_Jageshwar_9);
var lyr_Jageshwar_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Jageshwar_9, 
                style: style_Jageshwar_9,
                popuplayertitle: 'Jageshwar',
                interactive: true,
                title: '<img src="styles/legend/Jageshwar_9.png" /> Jageshwar'
            });
var format_Dahej_10 = new ol.format.GeoJSON();
var features_Dahej_10 = format_Dahej_10.readFeatures(json_Dahej_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Dahej_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Dahej_10.addFeatures(features_Dahej_10);
var lyr_Dahej_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Dahej_10, 
                style: style_Dahej_10,
                popuplayertitle: 'Dahej',
                interactive: true,
                title: '<img src="styles/legend/Dahej_10.png" /> Dahej'
            });
var format_Dolia_11 = new ol.format.GeoJSON();
var features_Dolia_11 = format_Dolia_11.readFeatures(json_Dolia_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Dolia_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Dolia_11.addFeatures(features_Dolia_11);
var lyr_Dolia_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Dolia_11, 
                style: style_Dolia_11,
                popuplayertitle: 'Dolia',
                interactive: true,
                title: '<img src="styles/legend/Dolia_11.png" /> Dolia'
            });
var format_Dhuvaran_12 = new ol.format.GeoJSON();
var features_Dhuvaran_12 = format_Dhuvaran_12.readFeatures(json_Dhuvaran_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Dhuvaran_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Dhuvaran_12.addFeatures(features_Dhuvaran_12);
var lyr_Dhuvaran_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Dhuvaran_12, 
                style: style_Dhuvaran_12,
                popuplayertitle: 'Dhuvaran',
                interactive: true,
                title: '<img src="styles/legend/Dhuvaran_12.png" /> Dhuvaran'
            });
var group_StudySites = new ol.layer.Group({
                                layers: [lyr_Suva_8,lyr_Jageshwar_9,lyr_Dahej_10,lyr_Dolia_11,lyr_Dhuvaran_12,],
                                fold: 'open',
                                title: 'Study Sites'});

lyr_OSMStandard_0.setVisible(true);lyr_GoogleHybrid_1.setVisible(true);lyr_GoogleSatellite_2.setVisible(true);lyr_FCC2024_3.setVisible(true);lyr_Mangrove_2024_4.setVisible(true);lyr_2040_Inundation_5.setVisible(true);lyr_DistanceLines_6.setVisible(true);lyr_HighTideLine_Bharuch_7.setVisible(true);lyr_Suva_8.setVisible(true);lyr_Jageshwar_9.setVisible(true);lyr_Dahej_10.setVisible(true);lyr_Dolia_11.setVisible(true);lyr_Dhuvaran_12.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_GoogleHybrid_1,lyr_GoogleSatellite_2,lyr_FCC2024_3,lyr_Mangrove_2024_4,lyr_2040_Inundation_5,lyr_DistanceLines_6,lyr_HighTideLine_Bharuch_7,group_StudySites];
lyr_2040_Inundation_5.set('fieldAliases', {'id': 'id', 'Location': 'Location', });
lyr_DistanceLines_6.set('fieldAliases', {'id': 'id', 'Location': 'Location', 'length': 'length', });
lyr_HighTideLine_Bharuch_7.set('fieldAliases', {'id': 'id', 'id_2': 'id_2', });
lyr_Suva_8.set('fieldAliases', {'id': 'id', 'name': 'name', 'area': 'area', });
lyr_Jageshwar_9.set('fieldAliases', {'id': 'id', 'name': 'name', 'area': 'area', });
lyr_Dahej_10.set('fieldAliases', {'id': 'id', 'name': 'name', 'area': 'area', });
lyr_Dolia_11.set('fieldAliases', {'id': 'id', 'name': 'name', 'area': 'area', });
lyr_Dhuvaran_12.set('fieldAliases', {'id': 'id', 'name': 'name', 'area': 'area', });
lyr_2040_Inundation_5.set('fieldImages', {'id': 'TextEdit', 'Location': 'TextEdit', });
lyr_DistanceLines_6.set('fieldImages', {'id': 'TextEdit', 'Location': 'TextEdit', 'length': 'TextEdit', });
lyr_HighTideLine_Bharuch_7.set('fieldImages', {'id': 'TextEdit', 'id_2': 'TextEdit', });
lyr_Suva_8.set('fieldImages', {'id': 'TextEdit', 'name': 'TextEdit', 'area': 'TextEdit', });
lyr_Jageshwar_9.set('fieldImages', {'id': 'TextEdit', 'name': 'TextEdit', 'area': 'TextEdit', });
lyr_Dahej_10.set('fieldImages', {'id': 'TextEdit', 'name': 'TextEdit', 'area': 'TextEdit', });
lyr_Dolia_11.set('fieldImages', {'id': 'TextEdit', 'name': 'TextEdit', 'area': 'TextEdit', });
lyr_Dhuvaran_12.set('fieldImages', {'id': 'TextEdit', 'name': 'TextEdit', 'area': 'TextEdit', });
lyr_2040_Inundation_5.set('fieldLabels', {'id': 'inline label - always visible', 'Location': 'inline label - always visible', });
lyr_DistanceLines_6.set('fieldLabels', {'id': 'no label', 'Location': 'inline label - always visible', 'length': 'inline label - always visible', });
lyr_HighTideLine_Bharuch_7.set('fieldLabels', {'id': 'hidden field', 'id_2': 'hidden field', });
lyr_Suva_8.set('fieldLabels', {'id': 'hidden field', 'name': 'inline label - always visible', 'area': 'hidden field', });
lyr_Jageshwar_9.set('fieldLabels', {'id': 'hidden field', 'name': 'inline label - always visible', 'area': 'hidden field', });
lyr_Dahej_10.set('fieldLabels', {'id': 'hidden field', 'name': 'inline label - always visible', 'area': 'hidden field', });
lyr_Dolia_11.set('fieldLabels', {'id': 'hidden field', 'name': 'inline label - always visible', 'area': 'hidden field', });
lyr_Dhuvaran_12.set('fieldLabels', {'id': 'hidden field', 'name': 'inline label - always visible', 'area': 'hidden field', });
lyr_Dhuvaran_12.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});