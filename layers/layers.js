var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Borough_Boundaries_20260417_1 = new ol.format.GeoJSON();
var features_Borough_Boundaries_20260417_1 = format_Borough_Boundaries_20260417_1.readFeatures(json_Borough_Boundaries_20260417_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Borough_Boundaries_20260417_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Borough_Boundaries_20260417_1.addFeatures(features_Borough_Boundaries_20260417_1);
var lyr_Borough_Boundaries_20260417_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Borough_Boundaries_20260417_1, 
                style: style_Borough_Boundaries_20260417_1,
                popuplayertitle: 'Borough_Boundaries_20260417',
                interactive: true,
                title: '<img src="styles/legend/Borough_Boundaries_20260417_1.png" /> Borough_Boundaries_20260417'
            });
var format_New_York_City_Automated_External_Defibrillator_AED_Inventory_20260417_2 = new ol.format.GeoJSON();
var features_New_York_City_Automated_External_Defibrillator_AED_Inventory_20260417_2 = format_New_York_City_Automated_External_Defibrillator_AED_Inventory_20260417_2.readFeatures(json_New_York_City_Automated_External_Defibrillator_AED_Inventory_20260417_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_New_York_City_Automated_External_Defibrillator_AED_Inventory_20260417_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_New_York_City_Automated_External_Defibrillator_AED_Inventory_20260417_2.addFeatures(features_New_York_City_Automated_External_Defibrillator_AED_Inventory_20260417_2);
var lyr_New_York_City_Automated_External_Defibrillator_AED_Inventory_20260417_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_New_York_City_Automated_External_Defibrillator_AED_Inventory_20260417_2, 
                style: style_New_York_City_Automated_External_Defibrillator_AED_Inventory_20260417_2,
                popuplayertitle: 'New_York_City_Automated_External_Defibrillator_(AED)_Inventory_20260417',
                interactive: true,
                title: 'New_York_City_Automated_External_Defibrillator_(AED)_Inventory_20260417'
            });
var format_FDNY_Firehouse_Listing_20260417_3 = new ol.format.GeoJSON();
var features_FDNY_Firehouse_Listing_20260417_3 = format_FDNY_Firehouse_Listing_20260417_3.readFeatures(json_FDNY_Firehouse_Listing_20260417_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_FDNY_Firehouse_Listing_20260417_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_FDNY_Firehouse_Listing_20260417_3.addFeatures(features_FDNY_Firehouse_Listing_20260417_3);
var lyr_FDNY_Firehouse_Listing_20260417_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_FDNY_Firehouse_Listing_20260417_3, 
                style: style_FDNY_Firehouse_Listing_20260417_3,
                popuplayertitle: 'FDNY_Firehouse_Listing_20260417',
                interactive: true,
                title: '<img src="styles/legend/FDNY_Firehouse_Listing_20260417_3.png" /> FDNY_Firehouse_Listing_20260417'
            });
var format_hospital_20260417_4 = new ol.format.GeoJSON();
var features_hospital_20260417_4 = format_hospital_20260417_4.readFeatures(json_hospital_20260417_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_hospital_20260417_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_hospital_20260417_4.addFeatures(features_hospital_20260417_4);
var lyr_hospital_20260417_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_hospital_20260417_4, 
                style: style_hospital_20260417_4,
                popuplayertitle: 'hospital_20260417',
                interactive: true,
                title: '<img src="styles/legend/hospital_20260417_4.png" /> hospital_20260417'
            });

lyr_OSMStandard_0.setVisible(true);lyr_Borough_Boundaries_20260417_1.setVisible(true);lyr_New_York_City_Automated_External_Defibrillator_AED_Inventory_20260417_2.setVisible(true);lyr_FDNY_Firehouse_Listing_20260417_3.setVisible(true);lyr_hospital_20260417_4.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_Borough_Boundaries_20260417_1,lyr_New_York_City_Automated_External_Defibrillator_AED_Inventory_20260417_2,lyr_FDNY_Firehouse_Listing_20260417_3,lyr_hospital_20260417_4];
lyr_Borough_Boundaries_20260417_1.set('fieldAliases', {':id': ':id', ':version': ':version', ':created_at': ':created_at', ':updated_at': ':updated_at', 'borocode': 'borocode', 'boroname': 'boroname', 'shape_area': 'shape_area', 'shape_leng': 'shape_leng', });
lyr_New_York_City_Automated_External_Defibrillator_AED_Inventory_20260417_2.set('fieldAliases', {':id': ':id', ':version': ':version', ':created_at': ':created_at', ':updated_at': ':updated_at', 'entity_name': 'entity_name', 'address': 'address', 'floor': 'floor', 'borough': 'borough', 'state': 'state', 'zip': 'zip', 'aednumpersontrained': 'aednumpersontrained', 'aednumaeds': 'aednumaeds', 'latitude': 'latitude', 'longitude': 'longitude', 'community_district': 'community_district', 'council_district': 'council_district', 'census_tract_2010': 'census_tract_2010', 'nta_code': 'nta_code', 'bbl': 'bbl', 'bin': 'bin', 'location_type': 'location_type', 'last_updated': 'last_updated', ':@computed_region_f5dn_yrer': ':@computed_region_f5dn_yrer', ':@computed_region_yeji_bk3q': ':@computed_region_yeji_bk3q', ':@computed_region_sbqj_enih': ':@computed_region_sbqj_enih', ':@computed_region_92fq_4b7q': ':@computed_region_92fq_4b7q', });
lyr_FDNY_Firehouse_Listing_20260417_3.set('fieldAliases', {'FacilityName': 'FacilityName', 'FacilityAddress': 'FacilityAddress', 'Borough': 'Borough', 'Postcode': 'Postcode', 'Latitude': 'Latitude', 'Longitude': 'Longitude', 'Community Board': 'Community Board', 'Community Council': 'Community Council', 'Census Tract': 'Census Tract', 'BIN': 'BIN', 'BBL': 'BBL', 'NTA': 'NTA', });
lyr_hospital_20260417_4.set('fieldAliases', {'facility_type': 'facility_type', 'borough': 'borough', 'facility_name': 'facility_name', 'cross_streets': 'cross_streets', 'phone': 'phone', ':id': ':id', ':version': ':version', ':created_at': ':created_at', ':updated_at': ':updated_at', ':@computed_region_efsh_h5xi': ':@computed_region_efsh_h5xi', ':@computed_region_f5dn_yrer': ':@computed_region_f5dn_yrer', ':@computed_region_yeji_bk3q': ':@computed_region_yeji_bk3q', ':@computed_region_92fq_4b7q': ':@computed_region_92fq_4b7q', ':@computed_region_sbqj_enih': ':@computed_region_sbqj_enih', });
lyr_Borough_Boundaries_20260417_1.set('fieldImages', {':id': 'TextEdit', ':version': 'TextEdit', ':created_at': 'DateTime', ':updated_at': 'DateTime', 'borocode': 'TextEdit', 'boroname': 'TextEdit', 'shape_area': 'TextEdit', 'shape_leng': 'TextEdit', });
lyr_New_York_City_Automated_External_Defibrillator_AED_Inventory_20260417_2.set('fieldImages', {':id': 'TextEdit', ':version': 'TextEdit', ':created_at': 'DateTime', ':updated_at': 'DateTime', 'entity_name': 'TextEdit', 'address': 'TextEdit', 'floor': 'TextEdit', 'borough': 'TextEdit', 'state': 'TextEdit', 'zip': 'TextEdit', 'aednumpersontrained': 'TextEdit', 'aednumaeds': 'TextEdit', 'latitude': 'TextEdit', 'longitude': 'TextEdit', 'community_district': 'TextEdit', 'council_district': 'TextEdit', 'census_tract_2010': 'TextEdit', 'nta_code': 'TextEdit', 'bbl': 'TextEdit', 'bin': 'TextEdit', 'location_type': 'TextEdit', 'last_updated': 'DateTime', ':@computed_region_f5dn_yrer': 'TextEdit', ':@computed_region_yeji_bk3q': 'TextEdit', ':@computed_region_sbqj_enih': 'TextEdit', ':@computed_region_92fq_4b7q': 'TextEdit', });
lyr_FDNY_Firehouse_Listing_20260417_3.set('fieldImages', {'FacilityName': 'TextEdit', 'FacilityAddress': 'TextEdit', 'Borough': 'TextEdit', 'Postcode': 'Range', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', 'Community Board': 'Range', 'Community Council': 'Range', 'Census Tract': 'TextEdit', 'BIN': 'TextEdit', 'BBL': 'TextEdit', 'NTA': 'TextEdit', });
lyr_hospital_20260417_4.set('fieldImages', {'facility_type': 'TextEdit', 'borough': 'TextEdit', 'facility_name': 'TextEdit', 'cross_streets': 'TextEdit', 'phone': 'TextEdit', ':id': 'TextEdit', ':version': 'TextEdit', ':created_at': 'DateTime', ':updated_at': 'DateTime', ':@computed_region_efsh_h5xi': 'TextEdit', ':@computed_region_f5dn_yrer': 'TextEdit', ':@computed_region_yeji_bk3q': 'TextEdit', ':@computed_region_92fq_4b7q': 'TextEdit', ':@computed_region_sbqj_enih': 'TextEdit', });
lyr_Borough_Boundaries_20260417_1.set('fieldLabels', {':id': 'no label', ':version': 'no label', ':created_at': 'no label', ':updated_at': 'no label', 'borocode': 'no label', 'boroname': 'no label', 'shape_area': 'no label', 'shape_leng': 'no label', });
lyr_New_York_City_Automated_External_Defibrillator_AED_Inventory_20260417_2.set('fieldLabels', {':id': 'no label', ':version': 'no label', ':created_at': 'no label', ':updated_at': 'no label', 'entity_name': 'no label', 'address': 'no label', 'floor': 'no label', 'borough': 'no label', 'state': 'no label', 'zip': 'no label', 'aednumpersontrained': 'no label', 'aednumaeds': 'no label', 'latitude': 'no label', 'longitude': 'no label', 'community_district': 'no label', 'council_district': 'no label', 'census_tract_2010': 'no label', 'nta_code': 'no label', 'bbl': 'no label', 'bin': 'no label', 'location_type': 'no label', 'last_updated': 'no label', ':@computed_region_f5dn_yrer': 'no label', ':@computed_region_yeji_bk3q': 'no label', ':@computed_region_sbqj_enih': 'no label', ':@computed_region_92fq_4b7q': 'no label', });
lyr_FDNY_Firehouse_Listing_20260417_3.set('fieldLabels', {'FacilityName': 'no label', 'FacilityAddress': 'no label', 'Borough': 'no label', 'Postcode': 'no label', 'Latitude': 'no label', 'Longitude': 'no label', 'Community Board': 'no label', 'Community Council': 'no label', 'Census Tract': 'no label', 'BIN': 'no label', 'BBL': 'no label', 'NTA': 'no label', });
lyr_hospital_20260417_4.set('fieldLabels', {'facility_type': 'no label', 'borough': 'no label', 'facility_name': 'inline label - visible with data', 'cross_streets': 'no label', 'phone': 'inline label - visible with data', ':id': 'no label', ':version': 'no label', ':created_at': 'no label', ':updated_at': 'no label', ':@computed_region_efsh_h5xi': 'no label', ':@computed_region_f5dn_yrer': 'no label', ':@computed_region_yeji_bk3q': 'no label', ':@computed_region_92fq_4b7q': 'no label', ':@computed_region_sbqj_enih': 'no label', });
lyr_hospital_20260417_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});