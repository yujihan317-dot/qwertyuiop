// 자동 생성된 코드입니다. 편집하지 마십시오.
namespace myTiles {
    //% fixedInstance jres blockIdentity=images._tile
    export const transparency16 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile1 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile2 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile3 = image.ofBuffer(hex``);

    helpers._registerFactory("tilemap", function(name: string) {
        switch(helpers.stringTrim(name)) {
            case "수준1":
            case "수준1":return tiles.createTilemap(hex`1e000d00010101010101010101030303030303030303030202020202020202020202010101010101010101010303030303030303030202020202020202020202010101010101010101010303030303030303030202020202020202020202010101010101010101010103030303030303030202020202020202020202010101010101010101010103030303030303030202020202020202020202010101010101010101010103030303030303030202020202020202020202010101010101010101010103030303030303030202020202020202020202010101010101010101010103030303030303030202020202020202020202010101010101010101010103030303030303030202020202020202020202010101010101010101010103030303030303030202020202020202020202010101010101010101010303030303030303030202020202020202020202010101010101010101010303030303030303030202020202020202020202010101010101010101030303030303030303030202020202020202020202`, img`
22222222...........2..........
222222222..........2..........
222222222..........2..........
2222222222.........2..........
2222222222.........2..........
2222222222.........2..........
2222222222.........2..........
2222222222.........2..........
2222222222.........2..........
2222222222.........2..........
222222222..........2..........
222222222..........2..........
22222222...........2..........
`, [myTiles.transparency16,myTiles.tile1,myTiles.tile2,sprites.castle.tileGrass1], TileScale.Sixteen);
        }
        return null;
    })

    helpers._registerFactory("tile", function(name: string) {
        switch(helpers.stringTrim(name)) {
            case "transparency16":return transparency16;
            case "myTile":
            case "tile1":return tile1;
            case "myTile0":
            case "tile2":return tile2;
            case "myTile1":
            case "tile3":return tile3;
        }
        return null;
    })

}
// 자동 생성된 코드입니다. 편집하지 마십시오.
